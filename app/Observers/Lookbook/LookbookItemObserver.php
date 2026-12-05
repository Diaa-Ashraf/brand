<?php

declare(strict_types=1);

namespace App\Observers\Lookbook;

use App\Models\LookbookItem;
use App\Support\CacheVersion;

class LookbookItemObserver
{
    public function saved(LookbookItem $item): void
    {
        CacheVersion::bump('lookbooks', 'collections');
    }

    public function deleted(LookbookItem $item): void
    {
        CacheVersion::bump('lookbooks', 'collections');
    }
}
