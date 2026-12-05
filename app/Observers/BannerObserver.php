<?php

declare(strict_types=1);

namespace App\Observers;

use App\Models\Banner;
use App\Support\CacheVersion;
use Illuminate\Support\Facades\Cache;

class BannerObserver
{
    public function saved(Banner $banner): void
    {
        $this->clearBannerCaches();
    }

    public function deleted(Banner $banner): void
    {
        $this->clearBannerCaches();
    }

    public function restored(Banner $banner): void
    {
        $this->clearBannerCaches();
    }

    protected function clearBannerCaches(): void
    {
        CacheVersion::bump('banners');

        Cache::forget('storefront_home_banners');
        Cache::forget('homepage_banners');
        Cache::forget('homepage_banners_ar');
        Cache::forget('homepage_banners_en');
    }
}
