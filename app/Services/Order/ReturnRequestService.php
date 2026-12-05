<?php

declare(strict_types=1);

namespace App\Services\Order;

use App\Enums\Order\ReturnStatus;
use App\Enums\Order\ReturnType;
use App\Jobs\Order\SendReturnStatusMail;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\ReturnRequest;
use App\Models\ReturnRequestItem;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class ReturnRequestService
{
    private const CACHE_TTL = 600;

    private const ELIGIBILITY_DAYS = 14;

    public function listForCustomer(int $userId, int $perPage = 10, int $page = 1): LengthAwarePaginator
    {
        return CacheVersion::remember(
            'return_requests',
            'customer_list',
            ['user_id' => $userId, 'per_page' => $perPage, 'page' => $page],
            self::CACHE_TTL,
            static function () use ($userId, $perPage, $page): LengthAwarePaginator {
                return ReturnRequest::select([
                    'id',
                    'request_number',
                    'order_id',
                    'user_id',
                    'type',
                    'status',
                    'refund_amount',
                    'stock_restored',
                    'created_at',
                ])
                    ->where('user_id', $userId)
                    ->with('order:id,public_order_id,order_number')
                    ->withCount('items')
                    ->latest('id')
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function findForCustomer(int $id, int $userId): ReturnRequest
    {
        return CacheVersion::remember(
            'return_requests',
            'customer_show',
            [
                'id' => $id,
                'user_id' => $userId,
                'orders_v' => CacheVersion::getVersion('orders'),
                'products_v' => CacheVersion::getVersion('products'),
            ],
            self::CACHE_TTL,
            static function () use ($id, $userId): ReturnRequest {
                return ReturnRequest::select([
                    'id',
                    'request_number',
                    'order_id',
                    'user_id',
                    'type',
                    'status',
                    'reason',
                    'admin_notes',
                    'refund_amount',
                    'stock_restored',
                    'processed_at',
                    'created_at',
                ])
                    ->where('user_id', $userId)
                    ->with([
                        'order:id,public_order_id,order_number,status,delivered_at,total_price',
                        'items' => static function ($iq): void {
                            $iq->select(['id', 'return_request_id', 'order_item_id', 'variant_id', 'exchange_variant_id', 'quantity'])
                                ->with([
                                    'orderItem:id,order_id,product_id,color_name,size_name,variant_sku,price,quantity,portion_label',
                                    'orderItem.product:id,name,slug,image',
                                    'variant:id,color_id,size_id,sku',
                                    'variant.color:id,name,hex',
                                    'variant.size:id,name',
                                    'exchangeVariant:id,color_id,size_id,sku',
                                    'exchangeVariant.color:id,name,hex',
                                    'exchangeVariant.size:id,name',
                                ]);
                        },
                    ])
                    ->findOrFail($id);
            }
        );
    }

    public function getEligibleOrder(int $orderId, int $userId): Order
    {
        $order = CacheVersion::remember(
            'return_requests',
            'eligible_order',
            [
                'order_id' => $orderId,
                'user_id' => $userId,
                'orders_v' => CacheVersion::getVersion('orders'),
                'products_v' => CacheVersion::getVersion('products'),
            ],
            self::CACHE_TTL,
            static function () use ($orderId, $userId): Order {
                return Order::select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'user_id',
                    'status',
                    'total_price',
                    'delivered_at',
                    'created_at',
                ])
                    ->where('user_id', $userId)
                    ->with([
                        'orderItems' => static function ($q): void {
                            $q->select([
                                'id',
                                'order_id',
                                'product_id',
                                'variant_id',
                                'color_name',
                                'size_name',
                                'variant_sku',
                                'price',
                                'quantity',
                                'portion_label',
                            ])->with([
                                'product:id,name,image,is_active',
                                'product.variants' => static fn ($vq) => $vq
                                    ->select(['id', 'product_id', 'color_id', 'size_id', 'sku', 'stock_quantity', 'is_active'])
                                    ->where('is_active', true)
                                    ->where('stock_quantity', '>', 0)
                                    ->with(['color:id,name', 'size:id,name']),
                            ]);
                        },
                    ])
                    ->findOrFail($orderId);
            }
        );

        $this->assertOrderIsEligible($order);

        return $order;
    }

    /**
     * @param  array{type: string, reason: string, items: array<int|string, array<string, mixed>>}  $data
     */
    public function createRequest(int $userId, int $orderId, array $data): ReturnRequest
    {
        return DB::transaction(function () use ($userId, $orderId, $data): ReturnRequest {
            $order = Order::select(['id', 'user_id', 'status', 'delivered_at', 'created_at'])
                ->where('user_id', $userId)
                ->lockForUpdate()
                ->findOrFail($orderId);

            $this->assertOrderIsEligible($order);

            $type = ReturnType::from((string) $data['type']);
            $orderItems = OrderItem::select(['id', 'order_id', 'product_id', 'variant_id', 'price', 'quantity'])
                ->where('order_id', $order->id)
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $existingRequestedQty = ReturnRequestItem::query()
                ->selectRaw('order_item_id, SUM(quantity) as total_qty')
                ->whereHas('returnRequest', static function ($q) use ($order): void {
                    $q->where('order_id', $order->id)
                        ->where('status', '!=', ReturnStatus::REJECTED->value);
                })
                ->groupBy('order_item_id')
                ->pluck('total_qty', 'order_item_id')
                ->all();

            $selectedRows = [];
            $requestedExchangeQty = [];
            $refundAmount = 0.0;

            foreach ($data['items'] as $rawRow) {
                $qty = (int) ($rawRow['quantity'] ?? 0);
                if ($qty <= 0) {
                    continue;
                }

                $orderItemId = (int) ($rawRow['order_item_id'] ?? 0);
                $orderItem = $orderItems->get($orderItemId);
                if (! $orderItem) {
                    throw ValidationException::withMessages([
                        'items' => 'أحد الأصناف المختارة لا ينتمي لهذا الطلب.',
                    ]);
                }

                $alreadyReturned = (int) ($existingRequestedQty[$orderItemId] ?? 0);
                $remainingQty = max(0, (int) $orderItem->quantity - $alreadyReturned);

                if ($qty > $remainingQty) {
                    throw ValidationException::withMessages([
                        'items' => "الكمية المطلوبة للاسترجاع أو الاستبدال تتجاوز المتبقي من الصنف ({$remainingQty} قطعة).",
                    ]);
                }

                $existingRequestedQty[$orderItemId] = $alreadyReturned + $qty;

                $exchangeVariantId = null;
                if ($type === ReturnType::EXCHANGE) {
                    $exchangeVariantId = isset($rawRow['exchange_variant_id']) && $rawRow['exchange_variant_id']
                        ? (int) $rawRow['exchange_variant_id']
                        : null;

                    if (! $exchangeVariantId) {
                        throw ValidationException::withMessages([
                            'items' => 'يرجى اختيار المقاس أو اللون البديل عند طلب الاستبدال.',
                        ]);
                    }

                    if ($orderItem->variant_id && $exchangeVariantId === (int) $orderItem->variant_id) {
                        throw ValidationException::withMessages([
                            'items' => 'الخيار البديل يجب أن يكون مختلفاً عن المقاس/اللون الحالي.',
                        ]);
                    }

                    $targetVariant = ProductVariant::select(['id', 'product_id', 'stock_quantity', 'is_active'])
                        ->where('product_id', $orderItem->product_id)
                        ->where('is_active', true)
                        ->firstWhere('id', $exchangeVariantId);

                    $cumulativeExchangeQty = ($requestedExchangeQty[$exchangeVariantId] ?? 0) + $qty;
                    if (! $targetVariant || (int) $targetVariant->stock_quantity < $cumulativeExchangeQty) {
                        throw ValidationException::withMessages([
                            'items' => 'المقاس أو اللون البديل المختار غير متوفر حالياً بالكمية المطلوبة.',
                        ]);
                    }

                    $requestedExchangeQty[$exchangeVariantId] = $cumulativeExchangeQty;
                } else {
                    $refundAmount += round((float) $orderItem->price * $qty, 2);
                }

                $selectedRows[] = [
                    'order_item_id' => $orderItem->id,
                    'variant_id' => $orderItem->variant_id,
                    'exchange_variant_id' => $exchangeVariantId,
                    'quantity' => $qty,
                ];
            }

            if ($selectedRows === []) {
                throw ValidationException::withMessages([
                    'items' => 'يرجى تحديد قطعة واحدة على الأقل مع تحديد الكمية.',
                ]);
            }

            $returnRequest = ReturnRequest::create([
                'request_number' => $this->generateRequestNumber(),
                'order_id' => $order->id,
                'user_id' => $userId,
                'type' => $type,
                'status' => ReturnStatus::PENDING,
                'reason' => trim((string) $data['reason']),
                'refund_amount' => round($refundAmount, 2),
                'stock_restored' => false,
            ]);

            foreach ($selectedRows as $row) {
                $returnRequest->items()->create($row);
            }

            DB::afterCommit(static fn () => CacheVersion::bump('return_requests'));
            SendReturnStatusMail::dispatch($returnRequest->id)->afterCommit();

            return $returnRequest->load('items');
        });
    }

    public function paginateAdmin(int $perPage = 15, int $page = 1, string $status = '', string $search = ''): LengthAwarePaginator
    {
        $status = trim($status);
        $search = trim($search);

        return CacheVersion::remember(
            'return_requests',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'status' => $status, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $status, $search): LengthAwarePaginator {
                $escaped = addcslashes($search, '%_\\');

                return ReturnRequest::select([
                    'id',
                    'request_number',
                    'order_id',
                    'user_id',
                    'type',
                    'status',
                    'refund_amount',
                    'stock_restored',
                    'created_at',
                ])
                    ->with([
                        'order:id,public_order_id,order_number',
                        'user:id,name,phone',
                    ])
                    ->withCount('items')
                    ->when($status !== '', static fn ($q) => $q->where('status', $status))
                    ->when($search !== '', static function ($q) use ($escaped): void {
                        $q->where(static function ($sub) use ($escaped): void {
                            $sub->where('request_number', 'like', "%{$escaped}%")
                                ->orWhereHas('order', static fn ($oq) => $oq->where('public_order_id', 'like', "%{$escaped}%")->orWhere('order_number', 'like', "%{$escaped}%"))
                                ->orWhereHas('user', static fn ($uq) => $uq->where('name', 'like', "%{$escaped}%")->orWhere('phone', 'like', "%{$escaped}%"));
                        });
                    })
                    ->latest('id')
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function findForAdmin(int $id): ReturnRequest
    {
        return CacheVersion::remember(
            'return_requests',
            'admin_show',
            [
                'id' => $id,
                'orders_v' => CacheVersion::getVersion('orders'),
                'products_v' => CacheVersion::getVersion('products'),
            ],
            self::CACHE_TTL,
            static function () use ($id): ReturnRequest {
                return ReturnRequest::select([
                    'id',
                    'request_number',
                    'order_id',
                    'user_id',
                    'type',
                    'status',
                    'reason',
                    'admin_notes',
                    'refund_amount',
                    'stock_restored',
                    'processed_at',
                    'created_at',
                ])
                    ->with([
                        'user:id,name,email,phone',
                        'order:id,public_order_id,order_number,status,total_price,delivered_at',
                        'items' => static function ($iq): void {
                            $iq->select(['id', 'return_request_id', 'order_item_id', 'variant_id', 'exchange_variant_id', 'quantity'])
                                ->with([
                                    'orderItem:id,order_id,product_id,color_name,size_name,variant_sku,price,quantity,portion_label',
                                    'orderItem.product:id,name,sku,image',
                                    'variant:id,color_id,size_id,sku,stock_quantity',
                                    'variant.color:id,name,hex',
                                    'variant.size:id,name',
                                    'exchangeVariant:id,color_id,size_id,sku,stock_quantity',
                                    'exchangeVariant.color:id,name,hex',
                                    'exchangeVariant.size:id,name',
                                ]);
                        },
                    ])
                    ->findOrFail($id);
            }
        );
    }

    public function updateStatus(int $id, ReturnStatus $nextStatus, ?string $adminNotes = null): ReturnRequest
    {
        return DB::transaction(function () use ($id, $nextStatus, $adminNotes): ReturnRequest {
            $returnRequest = ReturnRequest::with('items.orderItem')
                ->lockForUpdate()
                ->findOrFail($id);

            if (! $returnRequest->status->canTransitionTo($nextStatus)) {
                throw ValidationException::withMessages([
                    'status' => "لا يمكن الانتقال من حالة «{$returnRequest->status->label()}» إلى «{$nextStatus->label()}».",
                ]);
            }

            $statusChanged = $returnRequest->status !== $nextStatus;
            $stockRestored = (bool) $returnRequest->stock_restored;
            $shouldSyncStock = in_array($nextStatus, [ReturnStatus::RECEIVED, ReturnStatus::COMPLETED], true)
                && ! $stockRestored;

            if ($shouldSyncStock) {
                $this->synchronizeStockOnReceipt($returnRequest);
                $stockRestored = true;
            }

            $returnRequest->update([
                'status' => $nextStatus,
                'admin_notes' => $adminNotes !== null && trim($adminNotes) !== '' ? trim($adminNotes) : $returnRequest->admin_notes,
                'stock_restored' => $stockRestored,
                'processed_at' => $statusChanged && in_array($nextStatus, [ReturnStatus::APPROVED, ReturnStatus::REJECTED, ReturnStatus::RECEIVED, ReturnStatus::COMPLETED], true)
                    ? now()
                    : $returnRequest->processed_at,
            ]);

            DB::afterCommit(static fn () => CacheVersion::bump('return_requests', 'products', 'catalog'));

            if ($statusChanged) {
                SendReturnStatusMail::dispatch($returnRequest->id)->afterCommit();
            }

            return $returnRequest->fresh();
        });
    }

    private function synchronizeStockOnReceipt(ReturnRequest $returnRequest): void
    {
        $touchedProductIds = [];

        foreach ($returnRequest->items as $item) {
            $qty = (int) $item->quantity;

            // 1. Restore returned piece back to original variant or product stock
            if ($item->variant_id) {
                $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                if ($variant) {
                    $variant->update(['stock_quantity' => (int) $variant->stock_quantity + $qty]);
                    $touchedProductIds[] = (int) $variant->product_id;
                }
            } elseif ($item->orderItem?->product_id) {
                $product = Product::lockForUpdate()->find($item->orderItem->product_id);
                if ($product) {
                    $newStock = $product->available_stock + $qty;
                    $product->update([
                        'stock_quantity' => $newStock,
                        'quantity' => $newStock,
                        'is_available' => $newStock > 0,
                    ]);
                }
            }

            // 2. For exchanges, deduct the replacement variant atomically
            if ($returnRequest->type === ReturnType::EXCHANGE && $item->exchange_variant_id) {
                $exchangeVariant = ProductVariant::lockForUpdate()->find($item->exchange_variant_id);
                if (! $exchangeVariant || ! $exchangeVariant->is_active || (int) $exchangeVariant->stock_quantity < $qty) {
                    throw ValidationException::withMessages([
                        'status' => 'المخزون الحالي للون أو المقاس البديل لم يعد كافياً لإتمام الاستبدال.',
                    ]);
                }

                $exchangeVariant->update([
                    'stock_quantity' => (int) $exchangeVariant->stock_quantity - $qty,
                ]);
                $touchedProductIds[] = (int) $exchangeVariant->product_id;
            }
        }

        foreach (array_unique($touchedProductIds) as $productId) {
            $product = Product::lockForUpdate()->find($productId);
            if (! $product) {
                continue;
            }
            $totalStock = (int) ProductVariant::where('product_id', $productId)
                ->where('is_active', true)
                ->sum('stock_quantity');

            $product->update([
                'stock_quantity' => $totalStock,
                'quantity' => $totalStock,
                'is_available' => $totalStock > 0,
            ]);
        }
    }

    private function assertOrderIsEligible(Order $order): void
    {
        if ($order->status !== Order::STATUS_DELIVERED) {
            throw ValidationException::withMessages([
                'order_id' => 'يمكن تقديم طلب الاسترجاع أو الاستبدال فقط للطلبات المكتملة والمُسلّمة.',
            ]);
        }

        $deliveredReference = $order->delivered_at ?? $order->created_at;
        if ($deliveredReference && $deliveredReference->lt(now()->subDays(self::ELIGIBILITY_DAYS))) {
            throw ValidationException::withMessages([
                'order_id' => 'انتهت مهلة الـ 14 يوماً المسموحة للاسترجاع أو الاستبدال لهذا الطلب.',
            ]);
        }
    }

    private function generateRequestNumber(): string
    {
        $prefix = 'RET-'.date('Ymd').'-';
        do {
            $candidate = $prefix.strtoupper(Str::random(4));
        } while (ReturnRequest::withTrashed()->where('request_number', $candidate)->exists());

        return $candidate;
    }
}
