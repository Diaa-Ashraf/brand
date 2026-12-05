<?php

declare(strict_types=1);

namespace App\Services\Admin\Attribute;

use App\Models\Color;
use App\Models\Size;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class AttributeService
{
    private const CACHE_TTL = 600;

    public function paginateColors(int $perPage = 20, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'colors',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                return Color::select(['id', 'name', 'hex', 'sort_order', 'is_active', 'created_at'])
                    ->when($search !== '', static fn ($q) => $q->where('name', 'like', "%{$search}%"))
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActiveColors(): Collection
    {
        return CacheVersion::remember('colors', 'active_list', [], 3600, static function (): Collection {
            return Color::select(['id', 'name', 'hex', 'sort_order'])
                ->active()
                ->ordered()
                ->get();
        });
    }

    public function findColor(int $id): Color
    {
        return Color::select(['id', 'name', 'hex', 'sort_order', 'is_active'])->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function createColor(array $data): Color
    {
        return DB::transaction(static function () use ($data): Color {
            $data['hex'] = strtoupper((string) $data['hex']);
            $data['is_active'] = (bool) ($data['is_active'] ?? true);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            return Color::create($data);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateColor(Color $color, array $data): Color
    {
        return DB::transaction(static function () use ($color, $data): Color {
            $data['hex'] = strtoupper((string) $data['hex']);
            $data['is_active'] = (bool) ($data['is_active'] ?? $color->is_active);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            $color->update($data);

            return $color->fresh();
        });
    }

    public function deleteColor(Color $color): bool
    {
        return DB::transaction(static fn (): bool => (bool) $color->delete());
    }

    public function paginateSizes(int $perPage = 25, int $page = 1, string $type = ''): LengthAwarePaginator
    {
        $type = trim($type);

        return CacheVersion::remember(
            'sizes',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'type' => $type],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $type): LengthAwarePaginator {
                return Size::select(['id', 'name', 'type', 'sort_order', 'is_active', 'created_at'])
                    ->when($type !== '', static fn ($q) => $q->where('type', $type))
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActiveSizes(?string $type = null): Collection
    {
        return CacheVersion::remember(
            'sizes',
            'active_list',
            ['type' => $type ?? 'all'],
            3600,
            static function () use ($type): Collection {
                return Size::select(['id', 'name', 'type', 'sort_order'])
                    ->active()
                    ->when($type !== null, static fn ($q) => $q->where('type', $type))
                    ->ordered()
                    ->get();
            }
        );
    }

    public function findSize(int $id): Size
    {
        return Size::select(['id', 'name', 'type', 'sort_order', 'is_active'])->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function createSize(array $data): Size
    {
        return DB::transaction(static function () use ($data): Size {
            $data['is_active'] = (bool) ($data['is_active'] ?? true);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            return Size::create($data);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function updateSize(Size $size, array $data): Size
    {
        return DB::transaction(static function () use ($size, $data): Size {
            $data['is_active'] = (bool) ($data['is_active'] ?? $size->is_active);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            $size->update($data);

            return $size->fresh();
        });
    }

    public function deleteSize(Size $size): bool
    {
        return DB::transaction(static fn (): bool => (bool) $size->delete());
    }
}
