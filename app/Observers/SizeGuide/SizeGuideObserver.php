<?php

declare(strict_types=1);

namespace App\Observers\SizeGuide;

use App\Models\SizeGuide;
use App\Support\CacheVersion;

class SizeGuideObserver
{
    public function saved(SizeGuide $sizeGuide): void
    {
        CacheVersion::bump('size_guides', 'categories', 'catalog');
    }

    public function deleted(SizeGuide $sizeGuide): void
    {
        CacheVersion::bump('size_guides', 'categories', 'catalog');
    }
}
