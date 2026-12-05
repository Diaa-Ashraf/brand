<?php

declare(strict_types=1);

namespace App\Observers;

use App\Models\Setting;
use App\Services\SettingsService;

class SettingObserver
{
    public function saved(Setting $setting): void
    {
        app(SettingsService::class)->clearCache();
    }

    public function deleted(Setting $setting): void
    {
        app(SettingsService::class)->clearCache();
    }
}
