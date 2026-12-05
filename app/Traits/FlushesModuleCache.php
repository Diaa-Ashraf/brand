<?php

declare(strict_types=1);

namespace App\Traits;

use App\Support\CacheVersion;
use Illuminate\Database\Eloquent\SoftDeletes;

trait FlushesModuleCache
{
    public static function bootFlushesModuleCache(): void
    {
        $flush = static function ($model): void {
            $modules = array_merge(
                [$model::cacheModule()],
                $model::relatedCacheModules()
            );
            CacheVersion::bump(...$modules);
        };

        static::saved($flush);
        static::deleted($flush);

        if (in_array(SoftDeletes::class, class_uses_recursive(static::class), true)) {
            static::restored($flush);
        }
    }

    public static function cacheModule(): string
    {
        return (new static)->getTable();
    }

    /**
     * @return list<string>
     */
    public static function relatedCacheModules(): array
    {
        return [];
    }
}
