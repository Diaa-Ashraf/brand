<?php

declare(strict_types=1);

namespace App\Services\Admin\Brand;

use App\Helpers\StorageHelper;
use App\Models\Brand;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class BrandService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'brands',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                return Brand::select(['id', 'name', 'slug', 'logo', 'description', 'website', 'sort_order', 'is_active', 'created_at'])
                    ->when($search !== '', static function ($query) use ($search): void {
                        $query->where(static function ($q) use ($search): void {
                            $q->where('name', 'like', "%{$search}%")
                                ->orWhere('slug', 'like', "%{$search}%");
                        });
                    })
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActive(): Collection
    {
        return CacheVersion::remember('brands', 'active_list', [], 3600, static function (): Collection {
            return Brand::select(['id', 'name', 'slug', 'logo', 'sort_order'])
                ->active()
                ->ordered()
                ->get();
        });
    }

    public function find(int $id): Brand
    {
        return Brand::select(['id', 'name', 'slug', 'logo', 'description', 'website', 'sort_order', 'is_active'])
            ->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $logo = null): Brand
    {
        return DB::transaction(function () use ($data, $logo): Brand {
            $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name']);
            $data['is_active'] = (bool) ($data['is_active'] ?? true);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            if ($logo !== null) {
                $data['logo'] = StorageHelper::upload($logo, 'brands');
            }

            return Brand::create($data);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Brand $brand, array $data, ?UploadedFile $logo = null): Brand
    {
        return DB::transaction(function () use ($brand, $data, $logo): Brand {
            $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name'], $brand->id);
            $data['is_active'] = (bool) ($data['is_active'] ?? $brand->is_active);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            if ($logo !== null) {
                $data['logo'] = StorageHelper::replace($logo, $brand->logo, 'brands');
            }

            $brand->update($data);

            return $brand->fresh();
        });
    }

    public function delete(Brand $brand): bool
    {
        return DB::transaction(static fn (): bool => (bool) $brand->delete());
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = trim((string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $source), '-');
        }
        $base = $base !== '' ? $base : 'brand-'.Str::lower(Str::random(6));

        $slug = $base;
        $counter = 1;

        while (Brand::withTrashed()
            ->where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
