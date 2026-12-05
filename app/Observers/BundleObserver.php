<?php

declare(strict_types=1);

namespace App\Observers;

use App\Models\Bundle;
use App\Support\CacheVersion;
use Illuminate\Support\Facades\Cache;

class BundleObserver
{
    public function saved(Bundle $bundle): void
    {
        $this->clearBundleCaches();
    }

    public function deleted(Bundle $bundle): void
    {
        $this->clearBundleCaches();
    }

    public function restored(Bundle $bundle): void
    {
        $this->clearBundleCaches();
    }

    protected function clearBundleCaches(): void
    {
        CacheVersion::bump('bundles');

        $locales = ['ar', 'en'];

        Cache::forget('storefront_home_bundles');
        Cache::forget('homepage_bundles');

        foreach ($locales as $locale) {
            Cache::forget('homepage_bundles_'.$locale);
            Cache::forget('site_bundles_'.$locale);
            Cache::forget('site_active_bundles_'.$locale);
        }
    }
}
