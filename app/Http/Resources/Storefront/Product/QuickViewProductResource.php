<?php

declare(strict_types=1);

namespace App\Http\Resources\Storefront\Product;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Product
 */
class QuickViewProductResource extends JsonResource
{
    /**
     * Disable default data wrapper so quick-view Alpine consumers read top-level fields directly.
     *
     * @var string|null
     */
    public static $wrap = null;

    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $baseFinalPrice = (float) ($this->final_price ?? $this->price);

        $variants = $this->variants
            ->where('is_active', true)
            ->values()
            ->map(static function ($variant) use ($baseFinalPrice): array {
                $overridePrice = $variant->price !== null && (float) $variant->price > 0
                    ? (float) $variant->price
                    : $baseFinalPrice;

                return [
                    'id' => $variant->id,
                    'color_id' => $variant->color_id,
                    'color_name' => $variant->color?->name,
                    'color_hex' => $variant->color?->hex,
                    'size_id' => $variant->size_id,
                    'size_name' => $variant->size?->name,
                    'sku' => $variant->sku,
                    'price' => $overridePrice,
                    'stock_quantity' => (int) $variant->stock_quantity,
                ];
            })
            ->all();

        $images = $this->images
            ->values()
            ->map(static fn ($img): array => [
                'id' => $img->id,
                'color_id' => $img->color_id,
                'url' => $img->image_url,
                'is_primary' => (bool) $img->is_primary,
            ])
            ->all();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'url' => route('product.show', $this->slug ?: $this->id),
            'add_to_cart_url' => route('AddToCart', $this->id),
            'brand' => $this->brand?->name,
            'category' => $this->category?->name,
            'gender_label' => $this->gender_label,
            'fit_label' => $this->fit_label,
            'image_url' => $this->image_url ?? asset('assets/site/img/horus-product-placeholder.svg'),
            'price' => (float) $this->price,
            'final_price' => $baseFinalPrice,
            'has_discount' => (bool) $this->has_discount,
            'discount_percentage' => (int) $this->discount_percentage,
            'available_stock' => $this->is_available ? (int) $this->available_stock : 0,
            'variants' => $variants,
            'images' => $images,
        ];
    }
}
