<?php

declare(strict_types=1);

namespace App\Services\Admin\Lookbook;

use App\Helpers\StorageHelper;
use App\Models\Lookbook;
use App\Models\LookbookItem;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class LookbookService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'lookbooks',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                $escaped = addcslashes($search, '%_\\');

                return Lookbook::select([
                    'id',
                    'collection_id',
                    'title',
                    'slug',
                    'subtitle',
                    'image',
                    'sort_order',
                    'is_active',
                    'created_at',
                ])
                    ->with('collection:id,name')
                    ->withCount('items')
                    ->when($search !== '', static function ($query) use ($escaped): void {
                        $query->where(static function ($q) use ($escaped): void {
                            $q->where('title', 'like', "%{$escaped}%")
                                ->orWhere('subtitle', 'like', "%{$escaped}%")
                                ->orWhere('slug', 'like', "%{$escaped}%");
                        });
                    })
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function find(int $id): Lookbook
    {
        return Lookbook::select([
            'id',
            'collection_id',
            'title',
            'slug',
            'subtitle',
            'description',
            'image',
            'sort_order',
            'is_active',
        ])
            ->with(['items' => static function ($q): void {
                $q->select(['id', 'lookbook_id', 'product_id', 'x_percent', 'y_percent', 'note', 'sort_order'])
                    ->with('product:id,name,sku,price,discount_price,image');
            }])
            ->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $image = null): Lookbook
    {
        $uploadedPath = $image !== null ? StorageHelper::upload($image, 'lookbooks') : null;

        try {
            return DB::transaction(function () use ($data, $uploadedPath): Lookbook {
                $items = $this->normalizeItems($data['items'] ?? []);
                unset($data['items']);

                $data['slug'] = $this->generateUniqueSlug((string) ($data['slug'] ?: $data['title']));
                $data['is_active'] = (bool) ($data['is_active'] ?? true);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($uploadedPath !== null) {
                    $data['image'] = $uploadedPath;
                }

                $lookbook = Lookbook::create($data);
                $this->syncItems($lookbook, $items);

                DB::afterCommit(static fn () => CacheVersion::bump('lookbooks', 'collections', 'catalog'));

                return $lookbook;
            });
        } catch (\Throwable $e) {
            if ($uploadedPath !== null) {
                StorageHelper::delete($uploadedPath, 'lookbooks');
            }

            throw $e;
        }
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Lookbook $lookbook, array $data, ?UploadedFile $image = null): Lookbook
    {
        $oldImage = $lookbook->image;
        $uploadedPath = $image !== null ? StorageHelper::upload($image, 'lookbooks') : null;

        try {
            return DB::transaction(function () use ($lookbook, $data, $uploadedPath, $oldImage): Lookbook {
                $items = $this->normalizeItems($data['items'] ?? []);
                unset($data['items']);

                $data['slug'] = $this->generateUniqueSlug((string) ($data['slug'] ?: $data['title']), $lookbook->id);
                $data['is_active'] = (bool) ($data['is_active'] ?? $lookbook->is_active);
                $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

                if ($uploadedPath !== null) {
                    $data['image'] = $uploadedPath;
                }

                $lookbook->update($data);
                $this->syncItems($lookbook, $items);

                if ($uploadedPath !== null && $oldImage) {
                    DB::afterCommit(static fn () => StorageHelper::delete($oldImage, 'lookbooks'));
                }

                DB::afterCommit(static fn () => CacheVersion::bump('lookbooks', 'collections', 'catalog'));

                return $lookbook->fresh();
            });
        } catch (\Throwable $e) {
            if ($uploadedPath !== null) {
                StorageHelper::delete($uploadedPath, 'lookbooks');
            }

            throw $e;
        }
    }

    public function delete(Lookbook $lookbook): bool
    {
        return DB::transaction(static function () use ($lookbook): bool {
            return (bool) $lookbook->delete();
        });
    }

    /**
     * @return list<array{product_id: int, x_percent: float, y_percent: float, note: ?string, sort_order: int}>
     */
    private function normalizeItems(mixed $rawItems): array
    {
        if (! is_array($rawItems)) {
            return [];
        }

        $seenProducts = [];
        $normalized = [];

        foreach (array_values($rawItems) as $index => $row) {
            if (! is_array($row)) {
                continue;
            }
            $productId = (int) ($row['product_id'] ?? 0);
            if ($productId <= 0 || isset($seenProducts[$productId])) {
                continue;
            }
            $seenProducts[$productId] = true;

            $x = max(0.0, min(100.0, (float) ($row['x_percent'] ?? 50)));
            $y = max(0.0, min(100.0, (float) ($row['y_percent'] ?? 50)));
            $note = isset($row['note']) && trim((string) $row['note']) !== '' ? trim((string) $row['note']) : null;

            $normalized[] = [
                'product_id' => $productId,
                'x_percent' => round($x, 2),
                'y_percent' => round($y, 2),
                'note' => $note,
                'sort_order' => $index + 1,
            ];
        }

        return $normalized;
    }

    /**
     * @param  list<array{product_id: int, x_percent: float, y_percent: float, note: ?string, sort_order: int}>  $items
     */
    private function syncItems(Lookbook $lookbook, array $items): void
    {
        $productIds = array_column($items, 'product_id');

        if ($productIds === []) {
            $lookbook->items()->delete();

            return;
        }

        $lookbook->items()->whereNotIn('product_id', $productIds)->delete();

        foreach ($items as $item) {
            LookbookItem::updateOrCreate(
                [
                    'lookbook_id' => $lookbook->id,
                    'product_id' => $item['product_id'],
                ],
                [
                    'x_percent' => $item['x_percent'],
                    'y_percent' => $item['y_percent'],
                    'note' => $item['note'],
                    'sort_order' => $item['sort_order'],
                ]
            );
        }
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = trim((string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $source), '-');
        }
        $base = $base !== '' ? $base : 'lookbook-'.Str::lower(Str::random(6));

        $slug = $base;
        $counter = 1;

        while (Lookbook::withTrashed()
            ->where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
