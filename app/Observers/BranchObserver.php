<?php

declare(strict_types=1);

namespace App\Observers;

use App\Models\Branch;
use App\Support\CacheVersion;
use Illuminate\Support\Facades\Cache;

class BranchObserver
{
    public function saved(Branch $branch): void
    {
        $this->clearBranchCaches();
    }

    public function deleted(Branch $branch): void
    {
        $this->clearBranchCaches();
    }

    public function restored(Branch $branch): void
    {
        $this->clearBranchCaches();
    }

    protected function clearBranchCaches(): void
    {
        CacheVersion::bump('branches');

        Cache::forget('storefront_home_branches');
        Cache::forget('site_branches');
    }
}
