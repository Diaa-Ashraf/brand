<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Setting;
use App\Support\CacheVersion;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;

class SettingsService
{
    protected const CACHE_KEY = 'global_settings_all';

    protected const CACHE_TTL = 86400; // 24 hours

    /**
     * In-request memoized settings array to avoid repeated cache reads.
     *
     * @var array<string, mixed>|null
     */
    private ?array $cachedAll = null;

    /**
     * Get a setting by key with optional default.
     */
    public function get(string $key, mixed $default = null): mixed
    {
        $settings = $this->all();

        return $settings[$key] ?? $default;
    }

    /**
     * Get all settings as key => formatted_value array (cached + memoized).
     *
     * @return array<string, mixed>
     */
    public function all(): array
    {
        if ($this->cachedAll !== null) {
            return $this->cachedAll;
        }

        return $this->cachedAll = CacheVersion::remember('settings', 'all', [], self::CACHE_TTL, static function (): array {
            return Setting::select(['key', 'value', 'type'])
                ->get()
                ->mapWithKeys(static fn (Setting $item): array => [$item->key => $item->formatted_value])
                ->toArray();
        });
    }

    /**
     * Get settings by group.
     */
    public function getGroup(string $group): Collection
    {
        return CacheVersion::remember('settings', 'group', ['group' => $group], self::CACHE_TTL, static function () use ($group): Collection {
            return Setting::select(['id', 'group', 'key', 'value', 'type', 'description'])
                ->where('group', $group)
                ->get();
        });
    }

    /**
     * Set/update a setting value.
     */
    public function set(string $key, mixed $value, string $group = 'general', string $type = 'text'): Setting
    {
        $setting = Setting::updateOrCreate(
            ['key' => $key],
            [
                'value' => is_array($value) ? json_encode($value) : $value,
                'group' => $group,
                'type' => $type,
            ]
        );

        $this->clearCache();

        return $setting;
    }

    /**
     * Check if a feature flag is enabled.
     */
    public function isFeatureEnabled(string $featureKey): bool
    {
        return (bool) $this->get($featureKey, false);
    }

    /**
     * Clear settings cache and in-request memoization.
     */
    public function clearCache(): void
    {
        $this->cachedAll = null;
        Cache::forget(self::CACHE_KEY);
        CacheVersion::bump('settings');
    }
}
