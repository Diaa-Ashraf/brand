<?php

declare(strict_types=1);

namespace App\Observers\Lookbook;

use App\Helpers\StorageHelper;
use App\Models\Lookbook;
use App\Support\CacheVersion;

class LookbookObserver
{
    public function saved(Lookbook $lookbook): void
    {
        CacheVersion::bump('lookbooks', 'collections', 'catalog');
    }

    public function deleted(Lookbook $lookbook): void
    {
        CacheVersion::bump('lookbooks', 'collections', 'catalog');
    }

    public function restored(Lookbook $lookbook): void
    {
        CacheVersion::bump('lookbooks', 'collections', 'catalog');
    }

    public function forceDeleted(Lookbook $lookbook): void
    {
        StorageHelper::delete($lookbook->image, 'lookbooks');
        CacheVersion::bump('lookbooks', 'collections', 'catalog');
    }
}
