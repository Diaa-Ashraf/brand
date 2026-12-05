<?php

declare(strict_types=1);

namespace App\Observers\Brand;

use App\Helpers\StorageHelper;
use App\Models\Brand;
use App\Support\CacheVersion;

class BrandObserver
{
    public function saved(Brand $brand): void
    {
        CacheVersion::bump('brands', 'products', 'deals', 'collections', 'lookbooks', 'catalog');
    }

    public function deleted(Brand $brand): void
    {
        CacheVersion::bump('brands', 'products', 'deals', 'collections', 'lookbooks', 'catalog');
    }

    public function restored(Brand $brand): void
    {
        CacheVersion::bump('brands', 'products', 'deals', 'collections', 'lookbooks', 'catalog');
    }

    public function forceDeleted(Brand $brand): void
    {
        StorageHelper::delete($brand->logo, 'brands');
        CacheVersion::bump('brands', 'products', 'deals', 'collections', 'lookbooks', 'catalog');
    }
}
