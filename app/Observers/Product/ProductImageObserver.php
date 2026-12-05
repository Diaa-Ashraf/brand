<?php

declare(strict_types=1);

namespace App\Observers\Product;

use App\Helpers\StorageHelper;
use App\Models\ProductImage;
use App\Support\CacheVersion;
use Illuminate\Support\Facades\DB;

class ProductImageObserver
{
    public function saved(ProductImage $image): void
    {
        CacheVersion::bump('products', 'deals', 'collections', 'lookbooks', 'catalog');
    }

    public function deleted(ProductImage $image): void
    {
        $path = $image->image;

        DB::afterCommit(static function () use ($path): void {
            StorageHelper::delete($path, 'products');
        });

        CacheVersion::bump('products', 'deals', 'collections', 'lookbooks', 'catalog');
    }
}
