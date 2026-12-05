<?php

declare(strict_types=1);

namespace App\Observers\Section;

use App\Models\Section;
use App\Support\CacheVersion;

class SectionObserver
{
    public function saved(Section $section): void
    {
        CacheVersion::bump('sections', 'categories', 'collections', 'catalog');
    }

    public function deleted(Section $section): void
    {
        CacheVersion::bump('sections', 'categories', 'collections', 'catalog');
    }
}
