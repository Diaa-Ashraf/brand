<?php

declare(strict_types=1);

namespace App\Services\Storefront;

use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\StockAlert;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class StockAlertService
{
    /**
     * Subscribe a customer email/phone to back-in-stock notifications for an out-of-stock product/variant.
     *
     * @param  array{product_id: int, variant_id?: ?int, email: string, phone?: ?string}  $data
     */
    public function subscribe(array $data, ?int $userId = null): StockAlert
    {
        return DB::transaction(static function () use ($data, $userId): StockAlert {
            $productId = (int) $data['product_id'];
            $variantId = isset($data['variant_id']) && $data['variant_id'] ? (int) $data['variant_id'] : null;
            $email = mb_strtolower(trim((string) $data['email']), 'UTF-8');
            $phone = isset($data['phone']) && trim((string) $data['phone']) !== '' ? trim((string) $data['phone']) : null;

            $product = Product::select(['id', 'is_active', 'is_available', 'stock_quantity', 'quantity'])
                ->with('variants:id,product_id,stock_quantity,is_active')
                ->active()
                ->findOrFail($productId);

            if ($variantId !== null) {
                $variant = ProductVariant::select(['id', 'product_id', 'stock_quantity', 'is_active'])
                    ->where('product_id', $product->id)
                    ->where('is_active', true)
                    ->find($variantId);

                if (! $variant) {
                    throw ValidationException::withMessages([
                        'variant_id' => 'اللون أو المقاس المحدد غير متاح.',
                    ]);
                }

                if ((int) $variant->stock_quantity > 0) {
                    throw ValidationException::withMessages([
                        'variant_id' => 'هذا المقاس متوفر حالياً بالمخزون، يمكنك طلبه الآن.',
                    ]);
                }
            } elseif ($product->available_stock > 0 && $product->is_available) {
                throw ValidationException::withMessages([
                    'product_id' => 'هذا المنتج متوفر حالياً بالمخزون، يمكنك طلبه الآن.',
                ]);
            }

            $existing = StockAlert::select(['id', 'phone', 'user_id'])
                ->pending()
                ->where('product_id', $productId)
                ->when(
                    $variantId !== null,
                    static fn ($q) => $q->where('variant_id', $variantId),
                    static fn ($q) => $q->whereNull('variant_id')
                )
                ->where('email', $email)
                ->lockForUpdate()
                ->first();

            if ($existing) {
                $existing->update([
                    'phone' => $phone ?? $existing->phone,
                    'user_id' => $userId ?? $existing->user_id,
                ]);

                return $existing->fresh();
            }

            return StockAlert::create([
                'product_id' => $productId,
                'variant_id' => $variantId,
                'user_id' => $userId,
                'email' => $email,
                'phone' => $phone,
            ]);
        });
    }
}
