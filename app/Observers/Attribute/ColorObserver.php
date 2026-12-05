<?php

declare(strict_types=1);

namespace App\Observers\Attribute;

use App\Models\Color;
use App\Support\CacheVersion;

class ColorObserver
{
    public function saved(Color $color): void
    {
        CacheVersion::bump('colors', 'products', 'deals', 'collections', 'lookbooks', 'brands', 'catalog');
    }

    public function deleted(Color $color): void
    {
        CacheVersion::bump('colors', 'products', 'deals', 'collections', 'lookbooks', 'brands', 'catalog');
    }
}
