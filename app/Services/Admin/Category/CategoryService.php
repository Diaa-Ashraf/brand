<?php

declare(strict_types=1);

namespace App\Services\Admin\Category;

use App\Helpers\StorageHelper;
use App\Models\Category;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Throwable;

class CategoryService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'categories',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                return Category::select(['id', 'parent_id', 'section_id', 'size_guide_id', 'name', 'slug', 'description', 'image', 'sort_order', 'is_active', 'created_at'])
                    ->with([
                        'section:id,name',
                        'sizeGuide:id,name',
                        'parent:id,name',
                    ])
                    ->withCount('products')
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

    public function listActive(?int $excludeId = null): Collection
    {
        return CacheVersion::remember(
            'categories',
            'active_list',
            ['exclude' => $excludeId ?? 0],
            3600,
            static function () use ($excludeId): Collection {
                return Category::select(['id', 'name', 'section_id'])
                    ->active()
                    ->when($excludeId !== null, static fn ($q) => $q->where('id', '!=', $excludeId))
                    ->ordered()
                    ->get();
            }
        );
    }

    public function find(int $id): Category
    {
        return CacheVersion::remember(
            'categories',
            'single',
            ['id' => $id],
            self::CACHE_TTL,
            static fn (): Category => Category::select([
                'id',
                'parent_id',
                'section_id',
                'size_guide_id',
                'name',
                'description',
                'slug',
                'image',
                'sort_order',
                'is_active',
            ])->findOrFail($id)
        );
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $image = null): Category
    {
        $newPath = $image !== null ? StorageHelper::upload($image, 'categories') : null;

        try {
            return DB::transaction(function () use ($data, $newPath): Category {
                $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name']);
                $data['is_active'] = (bool) ($data['is_active'] ?? true);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($newPath !== null) {
                    $data['image'] = $newPath;
                }

                return Category::create($data);
            });
        } catch (Throwable $e) {
            if ($newPath !== null) {
                StorageHelper::delete($newPath, 'categories');
            }

            throw $e;
        }
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Category $category, array $data, ?UploadedFile $image = null): Category
    {
        $oldImage = $category->image;
        $newPath = $image !== null ? StorageHelper::upload($image, 'categories') : null;

        try {
            return DB::transaction(function () use ($category, $data, $newPath, $oldImage): Category {
                $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name'], $category->id);
                $data['is_active'] = (bool) ($data['is_active'] ?? $category->is_active);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($newPath !== null) {
                    $data['image'] = $newPath;
                }

                $category->update($data);

                if ($newPath !== null && $oldImage) {
                    DB::afterCommit(static fn () => StorageHelper::delete($oldImage, 'categories'));
                }

                return $category->fresh();
            });
        } catch (Throwable $e) {
            if ($newPath !== null) {
                StorageHelper::delete($newPath, 'categories');
            }

            throw $e;
        }
    }

    public function delete(Category $category): bool
    {
        return DB::transaction(static function () use ($category): bool {
            $imagePath = $category->image;
            $deleted = (bool) $category->delete();

            if ($deleted && $imagePath) {
                DB::afterCommit(static fn () => StorageHelper::delete($imagePath, 'categories'));
            }

            return $deleted;
        });
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = trim((string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $source), '-');
        }
        $base = $base !== '' ? $base : 'category-'.Str::lower(Str::random(6));

        $slug = $base;
        $counter = 1;

        while (Category::where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
