<?php

declare(strict_types=1);

namespace App\Observers\Attribute;

use App\Models\Size;
use App\Support\CacheVersion;

class SizeObserver
{
    public function saved(Size $size): void
    {
        CacheVersion::bump('sizes', 'lookbooks', 'catalog');
    }

    public function deleted(Size $size): void
    {
        CacheVersion::bump('sizes', 'lookbooks', 'catalog');
    }
}
