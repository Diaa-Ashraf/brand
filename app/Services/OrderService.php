<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Branch;
use App\Models\Bundle;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use App\Support\CacheVersion;
use Exception;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderService
{
    private const CACHE_TTL = 600;

    /**
     * Create an order from cart items, check stock, deduct inventory and save customer info
     */
    public function createOrder(array $customerData, array $cartItems, array $totals, ?User $user = null): Order
    {
        return DB::transaction(function () use ($customerData, $cartItems, $totals, $user): Order {
            $currency = function_exists('get_active_currency') ? get_active_currency() : 'EGP';
            $exchangeRate = function_exists('get_exchange_rate') ? get_exchange_rate() : 1.0;
            $customerName = trim((string) ($customerData['name'] ?? '')) ?: ($user?->name ?? __('عميل مباشر'));
            $validatedBundles = [];
            $lockedVariants = [];
            $variantRequestedQty = [];
            $productRequestedQty = [];

            // 1. Validate stock availability before making any changes
            foreach ($cartItems as $item) {
                if (($item['type'] ?? 'product') === 'product') {
                    $product = Product::with('deals')->lockForUpdate()->find($item['id']);
                    if (! $product) {
                        throw new Exception(__('المنتج المطلوب لم يعد متوفراً.'));
                    }
                    if (! $product->is_active || ! $product->is_available) {
                        throw new Exception(__('المنتج ":product" لم يعد متاحاً للطلب. حدّث السلة وحاول مرة أخرى.', [
                            'product' => $product->name,
                        ]));
                    }

                    $variantId = isset($item['variant_id']) && $item['variant_id'] ? (int) $item['variant_id'] : null;
                    if ($variantId !== null) {
                        $variant = $lockedVariants[$variantId] ?? ProductVariant::with(['color:id,name', 'size:id,name'])
                            ->where('product_id', $product->id)
                            ->lockForUpdate()
                            ->find($variantId);

                        if (! $variant || ! $variant->is_active || (int) $variant->product_id !== (int) $product->id) {
                            throw new Exception(__('المقاس أو اللون المختار للمنتج ":product" لم يعد متاحاً.', [
                                'product' => $product->name,
                            ]));
                        }

                        $variant->setRelation('product', $product);
                        $lockedVariants[$variantId] = $variant;

                        $this->assertCartPriceIsCurrent($product, $item, $variant);

                        $qty = (int) $item['quantity'];
                        $variantRequestedQty[$variantId] = ($variantRequestedQty[$variantId] ?? 0) + $qty;
                        $variantStock = (int) $variant->stock_quantity;

                        if ($variantStock <= 5 && $variantRequestedQty[$variantId] > 1) {
                            throw new Exception(__('المنتج ":product" ذو كمية محدودة بالمخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.', [
                                'product' => $product->name,
                            ]));
                        }

                        if ($variantStock < $variantRequestedQty[$variantId]) {
                            throw new Exception(__('الكمية المطلوبة من ":product" غير متوفرة حالياً بالمخزون (المتبقي: :stock قطعة).', [
                                'product' => $product->name,
                                'stock' => $variantStock,
                            ]));
                        }
                    } else {
                        $this->assertCartPriceIsCurrent($product, $item);

                        $qty = (int) $item['quantity'];
                        $productRequestedQty[$product->id] = ($productRequestedQty[$product->id] ?? 0) + $qty;

                        if ($product->available_stock <= 5 && $productRequestedQty[$product->id] > 1) {
                            throw new Exception(__('المنتج ":product" ذو كمية محدودة بالمخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.', [
                                'product' => $product->name,
                            ]));
                        }
                        if ($product->available_stock < $productRequestedQty[$product->id]) {
                            throw new Exception(__('الكمية المطلوبة من ":product" غير متوفرة حالياً بالمخزون (المتبقي: :stock قطعة).', [
                                'product' => $product->name,
                                'stock' => $product->available_stock,
                            ]));
                        }
                    }
                } elseif (($item['type'] ?? '') === 'bundle') {
                    $bundle = Bundle::active()->with('products')->find($item['id']);
                    if (! $bundle || ! $bundle->is_valid) {
                        throw new Exception(__('هذا العرض المجمع لم يعد متاحاً. حدّث السلة وحاول مرة أخرى.'));
                    }
                    if ($bundle->products->isEmpty()) {
                        throw new Exception(__('العرض المجمع لا يحتوي على منتجات متاحة.'));
                    }
                    $validatedBundles[$bundle->id] = $bundle;
                    foreach ($bundle->products as $bundleProduct) {
                        $product = Product::lockForUpdate()->find($bundleProduct->id);
                        $requiredStock = (int) $bundleProduct->pivot->quantity * (int) $item['quantity'];
                        if (! $product || ! $product->is_active || ! $product->is_available || $product->available_stock < $requiredStock) {
                            throw new Exception(__('أحد منتجات العرض الترويجي غير متوفر بالكمية المطلوبة.'));
                        }
                    }
                }
            }

            // Determine initial status based on payment method
            $paymentMethod = $customerData['payment_method'] ?? Order::PAYMENT_METHOD_CASH;
            if ($paymentMethod === 'cash' || $paymentMethod === 'cod') {
                $paymentMethod = (($customerData['delivery_type'] ?? '') === Order::DELIVERY_TYPE_PICKUP)
                    ? Order::PAYMENT_METHOD_BRANCH
                    : Order::PAYMENT_METHOD_CASH;
            }
            $initialStatus = in_array($paymentMethod, [Order::PAYMENT_METHOD_INSTAPAY, Order::PAYMENT_METHOD_VODAFONE_CASH], true)
                ? Order::STATUS_UNDER_REVIEW
                : Order::STATUS_PENDING;

            // 2. Create the order record
            $order = Order::create([
                'public_order_id' => $customerData['public_order_id'] ?? $this->generatePublicOrderId(),
                'order_number' => $customerData['order_number'] ?? $this->generateOrderNumber(),
                'user_id' => $user?->id,
                'customer_name' => $customerName,
                'total_price' => (float) ($totals['grand_total'] ?? 0),
                'status' => $customerData['status'] ?? $initialStatus,
                'delivery_type' => $customerData['delivery_type'] ?? Order::DELIVERY_TYPE_DELIVERY,
                'branch_id' => $customerData['branch_id'] ?? null,
                'address' => $customerData['address'] ?? '',
                'phone' => $customerData['phone'] ?? '',
                'payment_method' => $paymentMethod,
                'coupon_code' => $customerData['coupon_code'] ?? ($totals['coupon_code'] ?? null),
                'discount_amount' => (float) ($customerData['discount_amount'] ?? ($totals['discount_amount'] ?? 0)),
                'payment_proof_image' => $customerData['payment_proof_image'] ?? null,
                'instapay_reference' => $customerData['instapay_reference'] ?? null,
                'notes' => $customerData['notes'] ?? null,
                'currency' => $currency,
                'exchange_rate' => $exchangeRate,
            ]);

            // 3. Create order items and deduct stock
            foreach ($cartItems as $item) {
                if (($item['type'] ?? 'product') === 'product') {
                    $variantId = isset($item['variant_id']) && $item['variant_id'] ? (int) $item['variant_id'] : null;
                    $variant = $variantId ? ($lockedVariants[$variantId] ?? ProductVariant::with(['color:id,name', 'size:id,name'])->lockForUpdate()->find($variantId)) : null;

                    $colorName = $item['color_name'] ?? $variant?->color?->name;
                    $sizeName = $item['size_name'] ?? $variant?->size?->name;
                    $variantSku = $item['variant_sku'] ?? $variant?->sku;
                    $portionLabel = $item['portion_label']
                        ?? (implode(' / ', array_filter([$colorName, $sizeName])) ?: $variantSku);

                    $order->orderItems()->create([
                        'product_id' => $item['id'],
                        'variant_id' => $variant?->id,
                        'color_name' => $colorName,
                        'size_name' => $sizeName,
                        'variant_sku' => $variantSku,
                        'price' => $item['price'],
                        'total_price' => $item['total'],
                        'quantity' => $item['quantity'],
                        'portion_type' => 'piece',
                        'portion_label' => $portionLabel,
                        'notes' => $item['notes'] ?? null,
                    ]);

                    $product = Product::lockForUpdate()->find($item['id']);
                    if ($variant !== null && $product !== null) {
                        $newVariantStock = max(0, (int) $variant->stock_quantity - (int) $item['quantity']);
                        $variant->update(['stock_quantity' => $newVariantStock]);
                        $this->syncProductStockFromVariants($product);
                    } elseif ($product !== null) {
                        $newStock = max(0, $product->available_stock - (int) $item['quantity']);
                        $this->saveStock($product, $newStock);
                    }
                } elseif (($item['type'] ?? '') === 'bundle') {
                    $bundle = $validatedBundles[$item['id']] ?? null;
                    if ($bundle) {
                        $bundleCount = (int) $item['quantity'];
                        $originalTotal = (float) $bundle->original_total;
                        $bundleTotal = round((float) $bundle->bundle_price * $bundleCount, 2);
                        $allocatedTotal = 0.0;
                        $products = $bundle->products->values();

                        foreach ($products as $index => $bundleProduct) {
                            $product = Product::lockForUpdate()->find($bundleProduct->id);
                            if (! $product) {
                                throw new Exception(__('أحد منتجات العرض الترويجي لم يعد متاحاً.'));
                            }

                            $perBundleQuantity = (int) ($bundleProduct->pivot->quantity ?? 1);
                            $lineQuantity = $perBundleQuantity * $bundleCount;
                            $weight = (float) $product->price * $perBundleQuantity;
                            $lineTotal = $index === $products->count() - 1
                                ? round($bundleTotal - $allocatedTotal, 2)
                                : round($bundleTotal * ($originalTotal > 0 ? $weight / $originalTotal : 1 / $products->count()), 2);
                            $allocatedTotal += $lineTotal;

                            $order->orderItems()->create([
                                'product_id' => $product->id,
                                'price' => round($lineTotal / max(1, $lineQuantity), 2),
                                'total_price' => $lineTotal,
                                'quantity' => $lineQuantity,
                                'portion_type' => 'bundle',
                                'portion_label' => __('ضمن عرض: :name', ['name' => $bundle->name]),
                            ]);

                            $newStock = max(0, $product->available_stock - $lineQuantity);
                            $this->saveStock($product, $newStock);
                        }
                    }
                }
            }

            return $order;
        });
    }

    /**
     * Allowed order status transitions (State Machine)
     */
    public const ALLOWED_TRANSITIONS = [
        Order::STATUS_PENDING => [
            Order::STATUS_CONFIRMED,
            Order::STATUS_PROCESSING,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_UNDER_REVIEW => [
            Order::STATUS_CONFIRMED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_CONFIRMED => [
            Order::STATUS_PROCESSING,
            Order::STATUS_READY_FOR_PICKUP,
            Order::STATUS_ON_THE_WAY,
            Order::STATUS_SHIPPED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_PROCESSING => [
            Order::STATUS_READY_FOR_PICKUP,
            Order::STATUS_ON_THE_WAY,
            Order::STATUS_SHIPPED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_READY_FOR_PICKUP => [
            Order::STATUS_DELIVERED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_ON_THE_WAY => [
            Order::STATUS_DELIVERED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_SHIPPED => [
            Order::STATUS_DELIVERED,
            Order::STATUS_CANCELLED,
        ],
        Order::STATUS_DELIVERED => [], // Terminal state
        Order::STATUS_CANCELLED => [
            Order::STATUS_PENDING,
            Order::STATUS_PROCESSING,
        ], // Reactivation
    ];

    /**
     * Update order status with state machine validation, corresponding timestamp and automatic stock synchronization
     */
    public function updateStatus(Order $order, string $status, ?string $reason = null): Order
    {
        $oldStatus = $order->status;

        if ($oldStatus !== $status) {
            $allowed = self::ALLOWED_TRANSITIONS[$oldStatus] ?? [];
            if (! in_array($status, $allowed)) {
                throw new Exception("لا يمكن تحويل حالة الطلب من '{$oldStatus}' إلى '{$status}'.");
            }
        }

        return DB::transaction(function () use ($order, $status, $reason, $oldStatus) {

            // 1. If moving TO cancelled from an active status -> restore reserved stock
            if ($oldStatus !== Order::STATUS_CANCELLED && $status === Order::STATUS_CANCELLED) {
                $this->restoreStockForOrder($order);
            }
            // 2. If moving FROM cancelled to an active status -> re-deduct stock
            elseif ($oldStatus === Order::STATUS_CANCELLED && $status !== Order::STATUS_CANCELLED) {
                $this->reDeductStockForOrder($order);
            }

            $updateData = ['status' => $status];

            if ($status === Order::STATUS_CONFIRMED) {
                $updateData['confirmed_at'] = now();
            } elseif (in_array($status, [Order::STATUS_SHIPPED, Order::STATUS_ON_THE_WAY, Order::STATUS_READY_FOR_PICKUP])) {
                $updateData['shipped_at'] = now();
            } elseif ($status === Order::STATUS_DELIVERED) {
                $updateData['delivered_at'] = now();
            } elseif ($status === Order::STATUS_CANCELLED) {
                $updateData['cancelled_at'] = now();
                $updateData['cancel_reason'] = $reason;
            }

            $order->update($updateData);

            // Trigger email notification to customer if email is available
            try {
                $order->loadMissing('user:id,email');
                $recipientEmail = $order->user?->email;
                if ($recipientEmail) {
                    \Illuminate\Support\Facades\Mail::to($recipientEmail)->queue(new \App\Mail\OrderStatusChanged($order));
                }
            } catch (\Throwable $e) {
                // Log and continue without breaking the transaction
                \Illuminate\Support\Facades\Log::warning('Failed to queue order status email: '.$e->getMessage());
            }

            return $order;
        });
    }

    /**
     * Restore stock for all items in an order (e.g. when order is cancelled or abandoned)
     */
    public function restoreStockForOrder(Order $order): void
    {
        $order->loadMissing('orderItems.product');

        foreach ($order->orderItems as $item) {
            if (! $item->product_id) {
                continue;
            }

            $product = Product::lockForUpdate()->find($item->product_id);
            if (! $product) {
                continue;
            }

            if ($item->variant_id) {
                $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                if ($variant) {
                    $variant->update([
                        'stock_quantity' => (int) $variant->stock_quantity + (int) $item->quantity,
                    ]);
                    $this->syncProductStockFromVariants($product);

                    continue;
                }
            }

            $newStock = $product->available_stock + $item->quantity;
            $this->saveStock($product, $newStock);
        }
    }

    /**
     * Re-deduct stock for all items in an order (e.g. when reactivating a cancelled order)
     */
    public function reDeductStockForOrder(Order $order): void
    {
        $order->loadMissing('orderItems.product');

        foreach ($order->orderItems as $item) {
            if (! $item->product_id) {
                continue;
            }

            $product = Product::lockForUpdate()->find($item->product_id);
            if (! $product) {
                continue;
            }

            if ($item->variant_id) {
                $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                if ($variant) {
                    if ((int) $variant->stock_quantity < (int) $item->quantity) {
                        throw new Exception(__('لا يمكن إعادة تفعيل الطلب لأن مخزون ":product" لم يعد كافياً.', [
                            'product' => $product->name,
                        ]));
                    }

                    $variant->update([
                        'stock_quantity' => (int) $variant->stock_quantity - (int) $item->quantity,
                    ]);
                    $this->syncProductStockFromVariants($product);

                    continue;
                }
            }

            if ($product->available_stock < $item->quantity) {
                throw new Exception(__('لا يمكن إعادة تفعيل الطلب لأن مخزون ":product" لم يعد كافياً.', [
                    'product' => $product->name,
                ]));
            }

            $newStock = $product->available_stock - $item->quantity;
            $this->saveStock($product, $newStock);
        }
    }

    private function syncProductStockFromVariants(Product $product): void
    {
        $totalStock = (int) ProductVariant::where('product_id', $product->id)
            ->where('is_active', true)
            ->sum('stock_quantity');

        $this->saveStock($product, $totalStock);
    }

    private function saveStock(Product $product, int $stock): void
    {
        $product->update([
            'stock_quantity' => $stock,
            'quantity' => $stock,
            'is_available' => $stock > 0,
        ]);
    }

    private function assertCartPriceIsCurrent(Product $product, array $item, ?ProductVariant $variant = null): void
    {
        if ($variant !== null) {
            $variant->setRelation('product', $product);
            $expectedPrice = (float) $variant->effective_price;
        } else {
            $expectedPrice = (float) $product->final_price;
        }

        if (abs($expectedPrice - (float) ($item['price'] ?? 0)) > 0.01) {
            throw new Exception(__('تغير سعر المنتج ":product" منذ إضافته للسلة. حدّث السلة قبل تأكيد الطلب.', [
                'product' => $product->name,
            ]));
        }
    }

    /**
     * Generate unique sequential order number
     */
    public function generateOrderNumber(): string
    {
        $prefix = 'HOR-'.date('Ymd').'-';
        do {
            $number = $prefix.strtoupper(Str::random(4));
        } while (Order::where('order_number', $number)->exists());

        return $number;
    }

    /**
     * Generate unique public order ID (e.g. HOR-20260926-XXXX)
     */
    public function generatePublicOrderId(): string
    {
        $prefix = 'HOR-'.date('Ymd').'-';
        do {
            $candidate = $prefix.strtoupper(Str::random(4));
        } while (Order::where('public_order_id', $candidate)->exists());

        return $candidate;
    }

    /**
     * @return array{branches: mixed, products: mixed, users: mixed}
     */
    public function getManualCreateFormData(): array
    {
        $branches = CacheVersion::remember('branches', 'admin_order_branches', [], self::CACHE_TTL, static function () {
            return Branch::select(['id', 'name', 'phone'])->ordered()->get();
        });

        $products = CacheVersion::remember('products', 'admin_order_products', [], self::CACHE_TTL, static function () {
            return Product::query()
                ->select(['id', 'name', 'price', 'quantity', 'stock_quantity', 'image', 'is_available'])
                ->where('is_available', true)
                ->orderBy('name', 'asc')
                ->get();
        });

        $users = CacheVersion::remember('orders', 'admin_order_users', [], 300, static function () {
            return User::select(['id', 'name', 'email', 'phone'])->latest('id')->limit(50)->get();
        });

        return compact('branches', 'products', 'users');
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function createManualOrder(array $data): Order
    {
        return DB::transaction(function () use ($data): Order {
            $currency = function_exists('get_active_currency') ? get_active_currency() : 'EGP';
            $exchangeRate = function_exists('get_exchange_rate') ? get_exchange_rate() : 1.0;

            $sourcePrefix = match ($data['order_source'] ?? '') {
                'whatsapp' => 'WA',
                'phone' => 'TEL',
                'branch' => 'POS',
                default => 'ADM',
            };

            $publicOrderId = 'HOR-'.$sourcePrefix.'-'.strtoupper(Str::random(5)).'-'.date('d');
            $orderNumber = 'ORD-'.date('Ymd').'-'.rand(1000, 9999);

            $totalPrice = 0.0;
            foreach ($data['items'] as $item) {
                $qty = max(1, (int) ($item['quantity'] ?? 1));
                $unitPrice = (float) ($item['price'] ?? 0);
                $totalPrice += ($qty * $unitPrice);
            }

            $sourceLabel = match ($data['order_source'] ?? '') {
                'whatsapp' => 'طلب واتساب مباشر (Manual WhatsApp)',
                'phone' => 'طلب هاتف مباشر (Manual Phone)',
                'branch' => 'طلب كاشير / فرع (In-Store)',
                default => 'طلب يدوي من لوحة التحكم',
            };
            $notesInput = trim((string) ($data['notes'] ?? ''));
            $fullNotes = trim(($notesInput !== '' ? $notesInput.' | ' : '')."[مصدر الطلب: {$sourceLabel}]");

            $status = (string) $data['status'];
            $order = Order::create([
                'public_order_id' => $publicOrderId,
                'order_number' => $orderNumber,
                'user_id' => ! empty($data['user_id']) ? (int) $data['user_id'] : null,
                'customer_name' => trim((string) $data['customer_name']),
                'total_price' => $totalPrice,
                'status' => $status,
                'delivery_type' => (string) $data['delivery_type'],
                'branch_id' => ! empty($data['branch_id']) ? (int) $data['branch_id'] : null,
                'address' => $data['address'] ?: ($data['delivery_type'] === 'pickup' ? 'استلام من الفرع' : ''),
                'phone' => trim((string) $data['phone']),
                'payment_method' => (string) $data['payment_method'],
                'notes' => $fullNotes,
                'currency' => $currency,
                'exchange_rate' => $exchangeRate,
                'confirmed_at' => in_array($status, ['confirmed', 'processing', 'ready_for_pickup', 'on_the_way', 'delivered'], true) ? now() : null,
                'delivered_at' => $status === 'delivered' ? now() : null,
            ]);

            foreach ($data['items'] as $itemData) {
                $qty = max(1, (int) ($itemData['quantity'] ?? 1));
                $unitPrice = (float) ($itemData['price'] ?? 0);
                $itemTotal = round($qty * $unitPrice, 2);

                $product = Product::lockForUpdate()->find((int) $itemData['product_id']);
                $variantId = ! empty($itemData['variant_id']) ? (int) $itemData['variant_id'] : null;
                $variant = $variantId ? ProductVariant::with(['color:id,name', 'size:id,name'])->where('product_id', $product?->id)->lockForUpdate()->find($variantId) : null;

                if (! $product || ! $product->is_active || ! $product->is_available) {
                    throw ValidationException::withMessages([
                        'items' => 'أحد المنتجات لم يعد متاحاً. حدّث الطلب وحاول مرة أخرى.',
                    ]);
                }

                if ($variantId !== null && (! $variant || ! $variant->is_active)) {
                    throw ValidationException::withMessages([
                        'items' => 'المقاس أو اللون المختار لا يتبع هذا المنتج أو لم يعد متاحاً.',
                    ]);
                }

                if ($variant !== null) {
                    if (! $variant->is_active || (int) $variant->stock_quantity < $qty) {
                        throw ValidationException::withMessages([
                            'items' => 'الكمية المطلوبة من المقاس/اللون المختار غير متوفرة بالمخزون.',
                        ]);
                    }
                    $variant->update(['stock_quantity' => (int) $variant->stock_quantity - $qty]);
                    $this->syncProductStockFromVariants($product);
                } else {
                    if ($product->available_stock < $qty) {
                        throw ValidationException::withMessages([
                            'items' => 'أحد المنتجات لم يعد متاحاً بالكمية المطلوبة. حدّث الطلب وحاول مرة أخرى.',
                        ]);
                    }
                    $newStock = max(0, $product->available_stock - $qty);
                    $this->saveStock($product, $newStock);
                }

                $order->orderItems()->create([
                    'product_id' => $product->id,
                    'variant_id' => $variant?->id,
                    'color_name' => $variant?->color?->name,
                    'size_name' => $variant?->size?->name,
                    'variant_sku' => $variant?->sku,
                    'price' => $unitPrice,
                    'total_price' => $itemTotal,
                    'quantity' => $qty,
                    'portion_type' => 'piece',
                    'portion_label' => $itemData['portion_label'] ?? 'قطعة',
                    'notes' => $itemData['notes'] ?? null,
                ]);
            }

            return $order;
        });
    }

    /**
     * @return array{orders: LengthAwarePaginator, branches: mixed}
     */
    public function paginateAdminOrders(array $filters, int $perPage = 15, int $page = 1): array
    {
        $normalized = [
            'status' => trim((string) ($filters['status'] ?? '')),
            'delivery_type' => trim((string) ($filters['delivery_type'] ?? '')),
            'payment_method' => trim((string) ($filters['payment_method'] ?? '')),
            'search' => trim((string) ($filters['search'] ?? '')),
            'per_page' => $perPage,
            'page' => $page,
        ];

        $orders = CacheVersion::remember('orders', 'admin_index', $normalized, self::CACHE_TTL, static function () use ($normalized, $perPage, $page): LengthAwarePaginator {
            $query = Order::query()
                ->select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'user_id',
                    'customer_name',
                    'total_price',
                    'status',
                    'delivery_type',
                    'branch_id',
                    'address',
                    'phone',
                    'payment_method',
                    'payment_proof_image',
                    'instapay_reference',
                    'notes',
                    'cancel_reason',
                    'currency',
                    'created_at',
                ])
                ->with([
                    'user:id,name,email,phone',
                    'branch:id,name',
                    'orderItems:id,order_id,product_id,variant_id,color_name,size_name,variant_sku,price,total_price,quantity,portion_label,notes',
                    'orderItems.product:id,name,slug,image',
                ])
                ->latest('id');

            if ($normalized['status'] !== '') {
                $query->where('status', $normalized['status']);
            }
            if ($normalized['delivery_type'] !== '') {
                $query->where('delivery_type', $normalized['delivery_type']);
            }
            if ($normalized['payment_method'] !== '') {
                $query->where('payment_method', $normalized['payment_method']);
            }
            if ($normalized['search'] !== '') {
                $escaped = addcslashes($normalized['search'], '%_\\');
                $query->where(static function ($q) use ($escaped): void {
                    $q->where('public_order_id', 'like', "%{$escaped}%")
                        ->orWhere('order_number', 'like', "%{$escaped}%")
                        ->orWhere('phone', 'like', "%{$escaped}%")
                        ->orWhere('customer_name', 'like', "%{$escaped}%")
                        ->orWhere('instapay_reference', 'like', "%{$escaped}%")
                        ->orWhereHas('user', static function ($uq) use ($escaped): void {
                            $uq->where('name', 'like', "%{$escaped}%")
                                ->orWhere('email', 'like', "%{$escaped}%");
                        });
                });
            }

            return $query->paginate($perPage, ['*'], 'page', $page);
        });

        $branches = CacheVersion::remember('branches', 'admin_orders_filter', [], 1800, static function () {
            return Branch::select(['id', 'name'])->ordered()->get();
        });

        return compact('orders', 'branches');
    }

    public function findAdminOrder(int $id): Order
    {
        return CacheVersion::remember('orders', 'admin_show', ['id' => $id], self::CACHE_TTL, static function () use ($id): Order {
            return Order::query()
                ->select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'user_id',
                    'customer_name',
                    'total_price',
                    'discount_amount',
                    'coupon_code',
                    'status',
                    'delivery_type',
                    'branch_id',
                    'address',
                    'phone',
                    'payment_method',
                    'payment_proof_image',
                    'instapay_reference',
                    'notes',
                    'cancel_reason',
                    'currency',
                    'confirmed_at',
                    'shipped_at',
                    'delivered_at',
                    'cancelled_at',
                    'created_at',
                ])
                ->with([
                    'user:id,name,email,phone',
                    'branch:id,name,address,phone',
                    'orderItems:id,order_id,product_id,variant_id,color_name,size_name,variant_sku,price,total_price,quantity,portion_label,notes',
                    'orderItems.product:id,name,slug,image',
                ])
                ->findOrFail($id);
        });
    }

    public function updateAdminOrderStatus(int $id, string $status, ?string $cancelReason = null): Order
    {
        $order = Order::findOrFail($id);

        return $this->updateStatus($order, $status, $cancelReason);
    }

    public function deleteAdminOrder(int $id): void
    {
        $order = Order::findOrFail($id);

        DB::transaction(function () use ($order): void {
            if ($order->status !== Order::STATUS_CANCELLED) {
                $this->restoreStockForOrder($order);
            }

            $order->orderItems()->delete();
            $order->delete();
        });
    }

    public function listForCustomer(int $userId, string $status = '', int $perPage = 10, int $page = 1): LengthAwarePaginator
    {
        $status = trim($status);

        return CacheVersion::remember(
            'orders',
            'customer_index',
            ['user_id' => $userId, 'status' => $status, 'per_page' => $perPage, 'page' => $page],
            self::CACHE_TTL,
            static function () use ($userId, $status, $perPage, $page): LengthAwarePaginator {
                return Order::select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'user_id',
                    'total_price',
                    'status',
                    'delivery_type',
                    'branch_id',
                    'payment_method',
                    'currency',
                    'created_at',
                ])
                    ->where('user_id', $userId)
                    ->with([
                        'branch:id,name',
                        'orderItems:id,order_id,product_id,variant_id,color_name,size_name,variant_sku,price,total_price,quantity,portion_label',
                        'orderItems.product:id,name,slug,image',
                    ])
                    ->when($status !== '' && $status !== 'all', static fn ($q) => $q->where('status', $status))
                    ->latest('id')
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function findForCustomer(int $userId, string $identifier): Order
    {
        return CacheVersion::remember(
            'orders',
            'customer_show',
            ['user_id' => $userId, 'identifier' => $identifier],
            self::CACHE_TTL,
            static function () use ($userId, $identifier): Order {
                return Order::select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'user_id',
                    'customer_name',
                    'phone',
                    'address',
                    'total_price',
                    'discount_amount',
                    'coupon_code',
                    'status',
                    'delivery_type',
                    'branch_id',
                    'payment_method',
                    'payment_proof_image',
                    'instapay_reference',
                    'notes',
                    'cancel_reason',
                    'currency',
                    'confirmed_at',
                    'shipped_at',
                    'delivered_at',
                    'cancelled_at',
                    'created_at',
                ])
                    ->where('user_id', $userId)
                    ->where(static function ($q) use ($identifier): void {
                        $q->where('id', $identifier)
                            ->orWhere('public_order_id', $identifier);
                    })
                    ->with([
                        'branch:id,name,address,phone',
                        'orderItems:id,order_id,product_id,variant_id,color_name,size_name,variant_sku,price,total_price,quantity,portion_label,notes',
                        'orderItems.product:id,name,slug,image',
                    ])
                    ->firstOrFail();
            }
        );
    }

    public function reorderToCart(int $userId, string $identifier, CartService $cartService): int
    {
        $order = Order::select(['id', 'user_id'])
            ->where('user_id', $userId)
            ->where(static function ($q) use ($identifier): void {
                $q->where('id', $identifier)
                    ->orWhere('public_order_id', $identifier);
            })
            ->with([
                'orderItems:id,order_id,product_id,variant_id,quantity,notes',
                'orderItems.product:id,is_active,is_available,stock_quantity,quantity',
            ])
            ->firstOrFail();

        $addedCount = 0;
        foreach ($order->orderItems as $item) {
            if ($item->product && $item->product->is_active && $item->product->available_stock > 0) {
                $result = $cartService->addProduct(
                    (int) $item->product_id,
                    (int) $item->quantity,
                    $item->notes,
                    $item->variant_id ? (int) $item->variant_id : null
                );
                if ($result['success']) {
                    $addedCount++;
                }
            }
        }

        return $addedCount;
    }

    public function findForTracking(string $searchTerm): ?Order
    {
        $searchTerm = trim($searchTerm);
        if ($searchTerm === '') {
            return null;
        }

        return CacheVersion::remember(
            'orders',
            'track',
            ['term' => $searchTerm],
            300,
            static function () use ($searchTerm): ?Order {
                return Order::select([
                    'id',
                    'public_order_id',
                    'order_number',
                    'customer_name',
                    'total_price',
                    'status',
                    'delivery_type',
                    'branch_id',
                    'payment_method',
                    'currency',
                    'confirmed_at',
                    'shipped_at',
                    'delivered_at',
                    'cancelled_at',
                    'created_at',
                ])
                    ->with([
                        'branch:id,name',
                        'orderItems:id,order_id,product_id,variant_id,color_name,size_name,variant_sku,price,total_price,quantity,portion_label',
                        'orderItems.product:id,name,slug,image',
                    ])
                    ->where('public_order_id', $searchTerm)
                    ->orWhere('order_number', $searchTerm)
                    ->first();
            }
        );
    }
}
