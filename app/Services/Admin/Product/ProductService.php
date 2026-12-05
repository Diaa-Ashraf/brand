<?php

declare(strict_types=1);

namespace App\Services\Admin\Product;

use App\Helpers\StorageHelper;
use App\Models\Product;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Throwable;

class ProductService
{
    private const CACHE_TTL = 300;

    public function __construct(
        private readonly ProductVariantService $variantService
    ) {}

    /**
     * @param  array{category_id?: int|null, section_id?: int|null, brand_id?: int|null, featured?: bool|null, search?: string|null}  $filters
     */
    public function paginate(array $filters = [], int $page = 1, int $perPage = 12): LengthAwarePaginator
    {
        $normalized = [
            'category_id' => $filters['category_id'] ?? null,
            'section_id' => $filters['section_id'] ?? null,
            'brand_id' => $filters['brand_id'] ?? null,
            'featured' => $filters['featured'] ?? null,
            'search' => isset($filters['search']) ? trim((string) $filters['search']) : null,
            'page' => max(1, $page),
            'per_page' => max(1, $perPage),
        ];

        return CacheVersion::remember(
            'products',
            'admin_index',
            $normalized,
            self::CACHE_TTL,
            static function () use ($normalized): LengthAwarePaginator {
                $query = Product::query()
                    ->select([
                        'id',
                        'name',
                        'sku',
                        'description',
                        'category_id',
                        'brand_id',
                        'section_id',
                        'gender',
                        'fit',
                        'image',
                        'price',
                        'discount_price',
                        'stock_quantity',
                        'quantity',
                        'featured',
                        'is_active',
                        'is_available',
                        'created_at',
                    ])
                    ->with([
                        'category:id,name',
                        'brand:id,name',
                        'section:id,name',
                        'deals:id,product_id,deal_price,starts_at,ends_at,is_active',
                        'variants:id,product_id,stock_quantity,is_active',
                    ])
                    ->latest();

                if ($normalized['category_id'] !== null) {
                    $query->where('category_id', $normalized['category_id']);
                }

                if ($normalized['section_id'] !== null) {
                    $query->where('section_id', $normalized['section_id']);
                }

                if ($normalized['brand_id'] !== null) {
                    $query->where('brand_id', $normalized['brand_id']);
                }

                if ($normalized['featured'] !== null) {
                    $query->where('featured', $normalized['featured']);
                }

                if ($normalized['search'] !== null && $normalized['search'] !== '') {
                    $search = $normalized['search'];
                    $query->where(static function ($q) use ($search): void {
                        $q->where('name', 'like', "%{$search}%")
                            ->orWhere('sku', 'like', "%{$search}%");
                    });
                }

                return $query->paginate($normalized['per_page'], ['*'], 'page', $normalized['page'])->withQueryString();
            }
        );
    }

    public function findForEdit(int $id): Product
    {
        return CacheVersion::remember(
            'products',
            'admin_edit',
            ['id' => $id],
            self::CACHE_TTL,
            static function () use ($id): Product {
                return Product::query()
                    ->select([
                        'id',
                        'name',
                        'sku',
                        'description',
                        'keywords',
                        'category_id',
                        'brand_id',
                        'section_id',
                        'gender',
                        'season',
                        'fit',
                        'material',
                        'care_instructions',
                        'image',
                        'quantity',
                        'stock_quantity',
                        'price',
                        'discount_price',
                        'slug',
                        'featured',
                        'is_active',
                        'is_available',
                        'sort_order',
                    ])
                    ->with([
                        'deals:id,product_id,deal_price,starts_at,ends_at,is_active',
                        'variants:id,product_id,color_id,size_id,sku,barcode,price,stock_quantity,is_active',
                        'variants.color:id,name,hex',
                        'variants.size:id,name,type',
                        'images:id,product_id,color_id,image,sort_order,is_primary',
                        'images.color:id,name,hex',
                    ])
                    ->findOrFail($id);
            }
        );
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, array<string, mixed>>  $variants
     * @param  array<string|int, array<int, UploadedFile>>  $colorImages
     */
    public function create(array $data, ?UploadedFile $image = null, array $variants = [], array $colorImages = []): Product
    {
        $newImagePath = $image !== null ? StorageHelper::upload($image, 'products') : null;
        $createdTempPaths = [];

        try {
            return DB::transaction(function () use ($data, $newImagePath, $variants, $colorImages, &$createdTempPaths): Product {
                $payload = $this->extractProductAttributes($data);
                $payload['image'] = $newImagePath ?? 'default.jpg';
                $payload['slug'] = $this->generateUniqueSlug((string) ($payload['slug'] ?? $payload['name']));
                $payload['created_by'] = auth()->id();

                $product = Product::create($payload);

                if ($variants !== []) {
                    $this->variantService->syncVariants($product, $variants);
                } else {
                    $this->variantService->ensureDefaultVariant($product, (int) $payload['stock_quantity']);
                }

                $createdTempPaths = $this->variantService->queueColorImages($product, $colorImages);

                return $product->fresh(['variants', 'images']);
            });
        } catch (Throwable $e) {
            if ($newImagePath !== null) {
                StorageHelper::delete($newImagePath, 'products');
            }
            $this->deleteLocalTempPaths($createdTempPaths);

            throw $e;
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, array<string, mixed>>|null  $variants
     * @param  array<string|int, array<int, UploadedFile>>  $colorImages
     * @param  list<int>  $deleteImageIds
     */
    public function update(
        int $id,
        array $data,
        ?UploadedFile $image = null,
        ?array $variants = null,
        array $colorImages = [],
        array $deleteImageIds = []
    ): Product {
        $product = Product::query()->findOrFail($id);
        $oldImage = $product->image;
        $newImagePath = $image !== null ? StorageHelper::upload($image, 'products') : null;
        $createdTempPaths = [];

        try {
            return DB::transaction(function () use ($product, $data, $newImagePath, $oldImage, $variants, $colorImages, $deleteImageIds, &$createdTempPaths): Product {
                $payload = $this->extractProductAttributes($data, $product);
                $payload['slug'] = $this->generateUniqueSlug((string) ($payload['slug'] ?? $payload['name']), $product->id);
                $payload['updated_by'] = auth()->id();

                if ($newImagePath !== null) {
                    $payload['image'] = $newImagePath;
                }

                $product->update($payload);

                if ($variants !== null) {
                    $this->variantService->syncVariants($product, $variants);
                }

                $createdTempPaths = $this->variantService->queueColorImages($product, $colorImages, $deleteImageIds);

                if ($newImagePath !== null && $oldImage && $oldImage !== 'default.jpg') {
                    DB::afterCommit(static fn () => StorageHelper::delete($oldImage, 'products'));
                }

                return $product->fresh(['variants', 'images']);
            });
        } catch (Throwable $e) {
            if ($newImagePath !== null) {
                StorageHelper::delete($newImagePath, 'products');
            }
            $this->deleteLocalTempPaths($createdTempPaths);

            throw $e;
        }
    }

    public function toggleFeatured(int $id): Product
    {
        return DB::transaction(static function () use ($id): Product {
            $product = Product::query()->findOrFail($id);
            $product->update(['featured' => ! $product->featured]);

            return $product;
        });
    }

    public function delete(int $id): void
    {
        DB::transaction(static function () use ($id): void {
            $product = Product::query()->findOrFail($id);
            $product->delete();
        });
    }

    /**
     * @param  list<string>  $tempPaths
     */
    private function deleteLocalTempPaths(array $tempPaths): void
    {
        if ($tempPaths === []) {
            return;
        }

        $tempDisk = Storage::disk('local');
        foreach ($tempPaths as $path) {
            if ($tempDisk->exists($path)) {
                $tempDisk->delete($path);
            }
        }
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function extractProductAttributes(array $data, ?Product $existing = null): array
    {
        $stock = (int) ($data['stock_quantity'] ?? $data['quantity'] ?? $existing?->stock_quantity ?? 0);
        $price = (float) ($data['price'] ?? $existing?->price ?? 0);

        return [
            'category_id' => $data['category_id'],
            'brand_id' => isset($data['brand_id']) && $data['brand_id'] !== '' ? (int) $data['brand_id'] : null,
            'section_id' => isset($data['section_id']) && $data['section_id'] !== '' ? (int) $data['section_id'] : null,
            'name' => $data['name'],
            'sku' => isset($data['sku']) && trim((string) $data['sku']) !== '' ? trim((string) $data['sku']) : null,
            'description' => $data['description'] ?? null,
            'keywords' => $data['keywords'] ?? null,
            'gender' => isset($data['gender']) && $data['gender'] !== '' ? (string) $data['gender'] : null,
            'season' => isset($data['season']) && trim((string) $data['season']) !== '' ? trim((string) $data['season']) : null,
            'fit' => isset($data['fit']) && trim((string) $data['fit']) !== '' ? trim((string) $data['fit']) : null,
            'material' => isset($data['material']) && trim((string) $data['material']) !== '' ? trim((string) $data['material']) : null,
            'care_instructions' => isset($data['care_instructions']) && trim((string) $data['care_instructions']) !== '' ? trim((string) $data['care_instructions']) : null,
            'price' => $price,
            'discount_price' => isset($data['discount_price']) && $data['discount_price'] !== '' ? (float) $data['discount_price'] : null,
            'stock_quantity' => $stock,
            'quantity' => $stock,
            'slug' => $data['slug'] ?? $existing?->slug,
            'featured' => (bool) ($data['featured'] ?? false),
            'is_active' => (bool) ($data['is_active'] ?? ($existing !== null ? $existing->is_active : true)),
            'is_available' => $price > 0 && $stock > 0,
            'sort_order' => (int) ($data['sort_order'] ?? $existing?->sort_order ?? 0),
        ];
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = 'product-'.time();
        }

        $slug = $base;
        $counter = 1;

        while (Product::query()
            ->withTrashed()
            ->where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = $base.'-'.$counter;
            $counter++;
        }

        return $slug;
    }
}
