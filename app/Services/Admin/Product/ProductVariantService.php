<?php

declare(strict_types=1);

namespace App\Services\Admin\Product;

use App\Enums\Product\SizeType;
use App\Jobs\Product\ProcessVariantImages;
use App\Models\Color;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Models\Size;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductVariantService
{
    /**
     * Sync a product's color × size variants inside a transaction using two-pass staging
     * so swaps and SKU/barcode reuse across a product's variants cannot violate unique constraints.
     *
     * @param  array<int, array<string, mixed>>  $variantsInput
     */
    public function syncVariants(Product $product, array $variantsInput): void
    {
        DB::transaction(function () use ($product, $variantsInput): void {
            $preparedRows = [];
            $seenPairs = [];
            $matchedVariantIds = [];

            foreach ($variantsInput as $row) {
                $variantId = isset($row['id']) && $row['id'] !== '' ? (int) $row['id'] : null;
                $colorId = isset($row['color_id']) && $row['color_id'] !== '' ? (int) $row['color_id'] : null;
                $sizeId = isset($row['size_id']) && $row['size_id'] !== '' ? (int) $row['size_id'] : null;
                $pairKey = ($colorId ?? 0).':'.($sizeId ?? 0);

                if (isset($seenPairs[$pairKey])) {
                    continue;
                }
                $seenPairs[$pairKey] = true;

                $variant = null;
                if ($variantId !== null) {
                    $variant = ProductVariant::query()
                        ->withTrashed()
                        ->where('product_id', $product->id)
                        ->find($variantId);
                }

                if ($variant === null) {
                    $variant = ProductVariant::query()
                        ->withTrashed()
                        ->where('product_id', $product->id)
                        ->when($colorId === null, static fn ($q) => $q->whereNull('color_id'), static fn ($q) => $q->where('color_id', $colorId))
                        ->when($sizeId === null, static fn ($q) => $q->whereNull('size_id'), static fn ($q) => $q->where('size_id', $sizeId))
                        ->when($matchedVariantIds !== [], static fn ($q) => $q->whereNotIn('id', $matchedVariantIds))
                        ->first();
                }

                $rawSku = isset($row['sku']) ? trim((string) $row['sku']) : '';
                $rawBarcode = isset($row['barcode']) ? trim((string) $row['barcode']) : '';
                $price = isset($row['price']) && $row['price'] !== '' ? round((float) $row['price'], 2) : null;

                if ($variant !== null) {
                    $matchedVariantIds[] = $variant->id;
                }

                $preparedRows[] = [
                    'variant' => $variant,
                    'color_id' => $colorId,
                    'size_id' => $sizeId,
                    'raw_sku' => $rawSku,
                    'barcode' => $rawBarcode !== '' ? $rawBarcode : null,
                    'price' => $price !== null && $price > 0 ? $price : null,
                    'stock_quantity' => max(0, (int) ($row['stock_quantity'] ?? 0)),
                    'is_active' => array_key_exists('is_active', $row) ? (bool) $row['is_active'] : true,
                ];
            }

            // Step 1: Soft-delete obsolete variants first and free up any SKU/barcode they held
            $obsoleteVariants = ProductVariant::query()
                ->where('product_id', $product->id)
                ->when($matchedVariantIds !== [], static fn ($q) => $q->whereNotIn('id', $matchedVariantIds))
                ->get();

            foreach ($obsoleteVariants as $obsolete) {
                $obsolete->update([
                    'sku' => $obsolete->sku.'__DEL_'.$obsolete->id.'_'.Str::random(4),
                    'barcode' => null,
                ]);
                $obsolete->delete();
            }

            // Also free SKUs/barcodes held by any already-trashed non-retained variants of this product
            $trashedColliders = ProductVariant::query()
                ->onlyTrashed()
                ->where('product_id', $product->id)
                ->when($matchedVariantIds !== [], static fn ($q) => $q->whereNotIn('id', $matchedVariantIds))
                ->get();

            foreach ($trashedColliders as $trashed) {
                if (! str_contains((string) $trashed->sku, '__DEL_')) {
                    $trashed->update([
                        'sku' => $trashed->sku.'__DEL_'.$trashed->id.'_'.Str::random(4),
                        'barcode' => null,
                    ]);
                }
            }

            // Step 2: Stage retained variants with temporary unique SKU/null coordinates so swaps cannot collide
            foreach ($preparedRows as $item) {
                /** @var ProductVariant|null $variant */
                $variant = $item['variant'];
                if ($variant === null) {
                    continue;
                }

                if ($variant->trashed()) {
                    $variant->restore();
                }

                $variant->update([
                    'color_id' => null,
                    'size_id' => null,
                    'sku' => '__TMP_'.$variant->id.'_'.Str::random(8),
                    'barcode' => null,
                ]);
            }

            // Step 3: Apply final attributes for all retained and newly created variants
            foreach ($preparedRows as $item) {
                /** @var ProductVariant|null $variant */
                $variant = $item['variant'];
                $sku = $item['raw_sku'] !== ''
                    ? $item['raw_sku']
                    : $this->generateUniqueSku($product->id, $item['color_id'], $item['size_id'], $variant?->id);

                $attributes = [
                    'product_id' => $product->id,
                    'color_id' => $item['color_id'],
                    'size_id' => $item['size_id'],
                    'sku' => $sku,
                    'barcode' => $item['barcode'],
                    'price' => $item['price'],
                    'stock_quantity' => $item['stock_quantity'],
                    'is_active' => $item['is_active'],
                ];

                if ($variant !== null) {
                    $variant->update($attributes);
                } else {
                    ProductVariant::create($attributes);
                }
            }

            if ($variantsInput === []) {
                $this->ensureDefaultVariant($product, max((int) $product->stock_quantity, (int) $product->quantity, 0));

                return;
            }

            $this->recalculateProductStock($product);
        });
    }

    /**
     * Create a single default "One Size" variant for products without custom combinations.
     */
    public function ensureDefaultVariant(Product $product, int $stockQuantity = 0): ProductVariant
    {
        return DB::transaction(function () use ($product, $stockQuantity): ProductVariant {
            $oneSize = Size::query()->firstOrCreate(
                ['name' => 'مقاس واحد', 'type' => SizeType::CLOTHING],
                ['sort_order' => 999, 'is_active' => true]
            );

            $existing = ProductVariant::query()
                ->withTrashed()
                ->where('product_id', $product->id)
                ->whereNull('color_id')
                ->where('size_id', $oneSize->id)
                ->first();

            if ($existing !== null) {
                if ($existing->trashed()) {
                    $existing->restore();
                }

                $existing->update([
                    'stock_quantity' => max(0, $stockQuantity),
                    'is_active' => (bool) $product->is_active,
                ]);

                $this->recalculateProductStock($product);

                return $existing->fresh();
            }

            $variant = ProductVariant::create([
                'product_id' => $product->id,
                'color_id' => null,
                'size_id' => $oneSize->id,
                'sku' => $this->generateUniqueSku($product->id, null, $oneSize->id),
                'barcode' => null,
                'price' => null,
                'stock_quantity' => max(0, $stockQuantity),
                'is_active' => (bool) $product->is_active,
            ]);

            $this->recalculateProductStock($product);

            return $variant;
        });
    }

    /**
     * Queue uploaded color-specific images for async WebP conversion and persist deletions.
     * Returns all temp paths written on local disk so callers can clean them up on rollback.
     *
     * @param  array<string|int, array<int, UploadedFile>>  $colorImagesInput
     * @param  list<int>  $deleteImageIds
     * @return list<string>
     */
    public function queueColorImages(Product $product, array $colorImagesInput = [], array $deleteImageIds = []): array
    {
        if ($deleteImageIds !== []) {
            ProductImage::query()
                ->where('product_id', $product->id)
                ->whereIn('id', $deleteImageIds)
                ->each(static function (ProductImage $image): void {
                    $image->delete();
                });
        }

        if ($colorImagesInput === []) {
            return [];
        }

        $validColorIds = Color::query()->pluck('id')->all();
        $createdTempPaths = [];

        foreach ($colorImagesInput as $colorKey => $files) {
            if (! is_array($files) || $files === []) {
                continue;
            }

            $colorId = null;
            if ($colorKey !== 'general' && $colorKey !== '' && (int) $colorKey > 0) {
                $candidateId = (int) $colorKey;
                if (! in_array($candidateId, $validColorIds, true)) {
                    continue;
                }
                $colorId = $candidateId;
            }

            $tempPaths = [];
            foreach ($files as $file) {
                if (! $file instanceof UploadedFile || ! $file->isValid()) {
                    continue;
                }

                $extension = $file->getClientOriginalExtension() ?: 'jpg';
                $stored = $file->storeAs(
                    'temp/variant-images',
                    Str::uuid()->toString().'.'.$extension,
                    'local'
                );

                if (is_string($stored) && $stored !== '') {
                    $tempPaths[] = $stored;
                    $createdTempPaths[] = $stored;
                }
            }

            if ($tempPaths !== []) {
                ProcessVariantImages::dispatch(
                    $product->id,
                    $colorId,
                    $tempPaths,
                    $colorId === null
                )->afterCommit();
            }
        }

        return $createdTempPaths;
    }

    public function recalculateProductStock(Product $product): void
    {
        $totalStock = (int) ProductVariant::query()
            ->where('product_id', $product->id)
            ->where('is_active', true)
            ->sum('stock_quantity');

        $product->update([
            'stock_quantity' => $totalStock,
            'quantity' => $totalStock,
            'is_available' => (float) $product->price > 0 && $totalStock > 0,
        ]);
    }

    private function generateUniqueSku(int $productId, ?int $colorId, ?int $sizeId, ?int $ignoreVariantId = null): string
    {
        $base = ($colorId === null && $sizeId !== null)
            ? sprintf('PRD-%d-OS', $productId)
            : sprintf('PRD-%d-C%d-S%d', $productId, $colorId ?? 0, $sizeId ?? 0);

        $sku = $base;
        $counter = 1;

        while (ProductVariant::query()
            ->withTrashed()
            ->where('sku', $sku)
            ->when($ignoreVariantId !== null, static fn ($q) => $q->where('id', '!=', $ignoreVariantId))
            ->exists()) {
            $sku = $base.'-'.$counter;
            $counter++;
        }

        return $sku;
    }
}
