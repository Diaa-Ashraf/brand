<?php

declare(strict_types=1);

namespace App\Services\Admin\Collection;

use App\Helpers\StorageHelper;
use App\Models\Collection as FashionCollection;
use App\Models\Product;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CollectionService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'collections',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                $escaped = addcslashes($search, '%_\\');

                return FashionCollection::select([
                    'id',
                    'section_id',
                    'name',
                    'slug',
                    'season',
                    'image',
                    'starts_at',
                    'ends_at',
                    'sort_order',
                    'is_active',
                    'created_at',
                ])
                    ->with('section:id,name')
                    ->withCount('products')
                    ->when($search !== '', static function ($query) use ($escaped): void {
                        $query->where(static function ($q) use ($escaped): void {
                            $q->where('name', 'like', "%{$escaped}%")
                                ->orWhere('season', 'like', "%{$escaped}%")
                                ->orWhere('slug', 'like', "%{$escaped}%");
                        });
                    })
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActive(): Collection
    {
        return CacheVersion::remember('collections', 'active_list', [], 3600, static function (): Collection {
            return FashionCollection::select(['id', 'name', 'slug', 'season', 'sort_order'])
                ->active()
                ->ordered()
                ->get();
        });
    }

    public function listSelectableProducts(): Collection
    {
        return CacheVersion::remember('products', 'admin_picker_list', [], 600, static function (): Collection {
            return Product::select(['id', 'name', 'sku', 'price', 'discount_price', 'image'])
                ->active()
                ->latest('id')
                ->take(200)
                ->get();
        });
    }

    public function find(int $id): FashionCollection
    {
        return FashionCollection::select([
            'id',
            'section_id',
            'name',
            'slug',
            'season',
            'description',
            'image',
            'starts_at',
            'ends_at',
            'sort_order',
            'is_active',
        ])
            ->with(['products' => static fn ($q) => $q->select(['products.id', 'products.name', 'products.sku'])])
            ->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $image = null): FashionCollection
    {
        $uploadedPath = $image !== null ? StorageHelper::upload($image, 'collections') : null;

        try {
            return DB::transaction(function () use ($data, $uploadedPath): FashionCollection {
                $productIds = $this->extractProductIds($data);
                unset($data['product_ids']);

                $data['slug'] = $this->generateUniqueSlug((string) ($data['slug'] ?: $data['name']));
                $data['is_active'] = (bool) ($data['is_active'] ?? true);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($uploadedPath !== null) {
                    $data['image'] = $uploadedPath;
                }

                $collection = FashionCollection::create($data);
                $collection->products()->sync($this->buildSyncPayload($productIds));

                DB::afterCommit(static fn () => CacheVersion::bump('collections', 'lookbooks', 'catalog'));

                return $collection;
            });
        } catch (\Throwable $e) {
            if ($uploadedPath !== null) {
                StorageHelper::delete($uploadedPath, 'collections');
            }

            throw $e;
        }
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(FashionCollection $collection, array $data, ?UploadedFile $image = null): FashionCollection
    {
        $oldImage = $collection->image;
        $uploadedPath = $image !== null ? StorageHelper::upload($image, 'collections') : null;

        try {
            return DB::transaction(function () use ($collection, $data, $uploadedPath, $oldImage): FashionCollection {
                $productIds = $this->extractProductIds($data);
                unset($data['product_ids']);

                $data['slug'] = $this->generateUniqueSlug((string) ($data['slug'] ?: $data['name']), $collection->id);
                $data['is_active'] = (bool) ($data['is_active'] ?? $collection->is_active);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($uploadedPath !== null) {
                    $data['image'] = $uploadedPath;
                }

                $collection->update($data);
                $collection->products()->sync($this->buildSyncPayload($productIds));

                if ($uploadedPath !== null && $oldImage) {
                    DB::afterCommit(static fn () => StorageHelper::delete($oldImage, 'collections'));
                }

                DB::afterCommit(static fn () => CacheVersion::bump('collections', 'lookbooks', 'catalog'));

                return $collection->fresh();
            });
        } catch (\Throwable $e) {
            if ($uploadedPath !== null) {
                StorageHelper::delete($uploadedPath, 'collections');
            }

            throw $e;
        }
    }

    public function delete(FashionCollection $collection): bool
    {
        return DB::transaction(static function () use ($collection): bool {
            return (bool) $collection->delete();
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return list<int>
     */
    private function extractProductIds(array $data): array
    {
        $raw = $data['product_ids'] ?? [];
        if (! is_array($raw)) {
            return [];
        }

        return array_values(array_unique(array_filter(array_map('intval', $raw), static fn (int $id): bool => $id > 0)));
    }

    /**
     * @param  list<int>  $productIds
     * @return array<int, array{sort_order: int}>
     */
    private function buildSyncPayload(array $productIds): array
    {
        $payload = [];
        foreach (array_values($productIds) as $index => $id) {
            $payload[$id] = ['sort_order' => $index + 1];
        }

        return $payload;
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = trim((string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $source), '-');
        }
        $base = $base !== '' ? $base : 'collection-'.Str::lower(Str::random(6));

        $slug = $base;
        $counter = 1;

        while (FashionCollection::withTrashed()
            ->where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
