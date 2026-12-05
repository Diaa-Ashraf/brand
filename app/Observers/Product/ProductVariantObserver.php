<?php

declare(strict_types=1);

namespace App\Observers\Product;

use App\Jobs\Product\NotifyBackInStock;
use App\Models\ProductVariant;
use App\Support\CacheVersion;

class ProductVariantObserver
{
    public function created(ProductVariant $variant): void
    {
        if ($variant->is_active && (int) $variant->stock_quantity > 0) {
            NotifyBackInStock::dispatch($variant->id)->afterCommit();
        }
    }

    public function updated(ProductVariant $variant): void
    {
        $oldStock = (int) $variant->getOriginal('stock_quantity');
        $oldActive = (bool) $variant->getOriginal('is_active');
        $newStock = (int) $variant->stock_quantity;

        if (($oldStock <= 0 || ! $oldActive) && $newStock > 0 && $variant->is_active) {
            NotifyBackInStock::dispatch($variant->id)->afterCommit();
        }
    }

    public function saved(ProductVariant $variant): void
    {
        $this->clearVariantCaches();
    }

    public function deleted(ProductVariant $variant): void
    {
        $this->clearVariantCaches();
    }

    public function restored(ProductVariant $variant): void
    {
        $this->clearVariantCaches();
    }

    public function forceDeleted(ProductVariant $variant): void
    {
        $this->clearVariantCaches();
    }

    private function clearVariantCaches(): void
    {
        CacheVersion::bump('products', 'deals', 'collections', 'lookbooks', 'catalog', 'categories');
    }
}
