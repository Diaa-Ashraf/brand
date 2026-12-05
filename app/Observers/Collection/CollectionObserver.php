<?php

declare(strict_types=1);

namespace App\Observers\Collection;

use App\Helpers\StorageHelper;
use App\Models\Collection;
use App\Support\CacheVersion;

class CollectionObserver
{
    public function saved(Collection $collection): void
    {
        CacheVersion::bump('collections', 'lookbooks', 'catalog');
    }

    public function deleted(Collection $collection): void
    {
        CacheVersion::bump('collections', 'lookbooks', 'catalog');
    }

    public function restored(Collection $collection): void
    {
        CacheVersion::bump('collections', 'lookbooks', 'catalog');
    }

    public function forceDeleted(Collection $collection): void
    {
        StorageHelper::delete($collection->image, 'collections');
        CacheVersion::bump('collections', 'lookbooks', 'catalog');
    }
}
