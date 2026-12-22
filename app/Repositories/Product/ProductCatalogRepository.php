<?php

declare(strict_types=1);

namespace App\Repositories\Product;

use App\Enums\Product\Fit;
use App\Enums\Product\Gender;
use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Color;
use App\Models\Product;
use App\Models\Section;
use App\Models\Size;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;

class ProductCatalogRepository implements ProductCatalogRepositoryInterface
{
    private const LIST_CACHE_TTL = 300;

    private const DETAIL_CACHE_TTL = 600;

    private const OPTIONS_CACHE_TTL = 1800;

    /** @var list<string> */
    private const ALLOWED_SORTS = ['latest', 'price_low', 'price_high', 'price_asc', 'price_desc', 'name', 'featured'];

    /**
     * {@inheritDoc}
     */
    public function filterCatalog(array $filters = [], int $perPage = 16, int $page = 1): LengthAwarePaginator
    {
        $normalized = $this->normalizeFilters($filters, $perPage, $page);

        return CacheVersion::remember(
            'catalog',
            'filtered_list',
            $normalized,
            self::LIST_CACHE_TTL,
            function () use ($normalized): LengthAwarePaginator {
                $query = Product::query()
                    ->select([
                        'id',
                        'name',
                        'slug',
                        'sku',
                        'description',
                        'image',
                        'price',
                        'discount_price',
                        'featured',
                        'is_available',
                        'stock_quantity',
                        'quantity',
                        'category_id',
                        'brand_id',
                        'section_id',
                        'gender',
                        'fit',
                        'season',
                        'material',
                        'is_weighted',
                        'unit_type',
                        'sort_order',
                        'created_at',
                    ])
                    ->active()
                    ->with([
                        'category:id,name,slug',
                        'brand:id,name,slug',
                        'deals' => static fn ($q) => $q->active()->select(['id', 'product_id', 'deal_price', 'starts_at', 'ends_at', 'is_active']),
                        'variants:id,product_id,color_id,size_id,sku,price,stock_quantity,is_active',
                        'variants.color:id,name,hex',
                        'images:id,product_id,color_id,image,is_primary,sort_order',
                    ]);

                $this->applyFiltersToQuery($query, $normalized);
                $this->applySorting($query, (string) $normalized['sort']);

                return $query->paginate($normalized['per_page'], ['*'], 'page', $normalized['page']);
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function getFilterOptions(): array
    {
        return CacheVersion::remember(
            'catalog',
            'filter_options',
            [],
            self::OPTIONS_CACHE_TTL,
            static function (): array {
                $activeProducts = Product::query()
                    ->active()
                    ->select(['category_id', 'brand_id', 'section_id', 'price', 'season'])
                    ->get();

                $sectionCounts = [];
                $categoryCounts = [];
                $brandCounts = [];
                $seasonSet = [];
                $minPrice = null;
                $maxPrice = 0.0;

                foreach ($activeProducts as $row) {
                    if ($row->section_id !== null) {
                        $sectionCounts[$row->section_id] = ($sectionCounts[$row->section_id] ?? 0) + 1;
                    }
                    if ($row->category_id !== null) {
                        $categoryCounts[$row->category_id] = ($categoryCounts[$row->category_id] ?? 0) + 1;
                    }
                    if ($row->brand_id !== null) {
                        $brandCounts[$row->brand_id] = ($brandCounts[$row->brand_id] ?? 0) + 1;
                    }
                    $season = is_string($row->season) ? trim($row->season) : '';
                    if ($season !== '') {
                        $seasonSet[$season] = true;
                    }
                    $price = (float) $row->price;
                    if ($price > 0) {
                        $minPrice = $minPrice === null ? $price : min($minPrice, $price);
                        $maxPrice = max($maxPrice, $price);
                    }
                }

                $sections = Section::query()
                    ->select(['id', 'name', 'slug', 'image'])
                    ->active()
                    ->ordered()
                    ->get()
                    ->each(static fn (Section $section) => $section->setAttribute('products_count', $sectionCounts[$section->id] ?? 0));

                $categories = Category::query()
                    ->select(['id', 'name', 'slug', 'section_id'])
                    ->active()
                    ->ordered()
                    ->get()
                    ->each(static fn (Category $category) => $category->setAttribute('products_count', $categoryCounts[$category->id] ?? 0));

                $brands = Brand::query()
                    ->select(['id', 'name', 'slug', 'logo'])
                    ->active()
                    ->ordered()
                    ->get()
                    ->each(static fn (Brand $brand) => $brand->setAttribute('products_count', $brandCounts[$brand->id] ?? 0));

                $seasons = array_keys($seasonSet);
                sort($seasons);

                return [
                    'sections' => $sections,
                    'categories' => $categories,
                    'brands' => $brands,
                    'colors' => Color::query()
                        ->select(['id', 'name', 'hex', 'sort_order'])
                        ->active()
                        ->ordered()
                        ->get(),
                    'sizes' => Size::query()
                        ->select(['id', 'name', 'type', 'sort_order'])
                        ->active()
                        ->ordered()
                        ->get(),
                    'genders' => Gender::options(),
                    'fits' => Fit::options(),
                    'seasons' => $seasons,
                    'price_range' => [
                        'min' => (float) ($minPrice ?? 0),
                        'max' => (float) $maxPrice,
                    ],
                ];
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function listCategoriesPage(int $perPage = 16, int $page = 1): LengthAwarePaginator
    {
        return CacheVersion::remember(
            'categories',
            'storefront_page',
            ['per_page' => max(1, $perPage), 'page' => max(1, $page)],
            self::OPTIONS_CACHE_TTL,
            static function () use ($perPage, $page): LengthAwarePaginator {
                return Category::query()
                    ->select(['id', 'section_id', 'name', 'slug', 'image', 'description', 'sort_order'])
                    ->active()
                    ->withCount(['products' => static fn (Builder $q): Builder => $q->active()])
                    ->ordered()
                    ->paginate(max(1, $perPage), ['*'], 'page', max(1, $page));
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function findActiveCategory(int|string $idOrSlug): Category
    {
        return CacheVersion::remember(
            'categories',
            'storefront_single',
            ['key' => (string) $idOrSlug],
            self::OPTIONS_CACHE_TTL,
            static function () use ($idOrSlug): Category {
                $query = Category::query()
                    ->select(['id', 'parent_id', 'section_id', 'size_guide_id', 'name', 'slug', 'description', 'image'])
                    ->active()
                    ->with([
                        'section:id,name,slug',
                        'sizeGuide:id,name,table,notes',
                    ]);

                return is_numeric($idOrSlug)
                    ? $query->whereKey((int) $idOrSlug)->firstOrFail()
                    : $query->where('slug', (string) $idOrSlug)->firstOrFail();
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function findActiveProduct(int|string $idOrSlug): Product
    {
        return CacheVersion::remember(
            'catalog',
            'product_detail',
            ['key' => (string) $idOrSlug],
            self::DETAIL_CACHE_TTL,
            static function () use ($idOrSlug): Product {
                $query = Product::query()
                    ->select([
                        'id',
                        'name',
                        'slug',
                        'sku',
                        'description',
                        'keywords',
                        'image',
                        'price',
                        'discount_price',
                        'featured',
                        'is_available',
                        'stock_quantity',
                        'quantity',
                        'category_id',
                        'brand_id',
                        'section_id',
                        'gender',
                        'season',
                        'fit',
                        'material',
                        'care_instructions',
                        'is_weighted',
                        'unit_type',
                        'created_at',
                    ])
                    ->active()
                    ->with([
                        'category:id,name,slug,size_guide_id',
                        'category.sizeGuide:id,name,table,notes',
                        'brand:id,name,slug,logo',
                        'section:id,name,slug',
                        'deals' => static fn ($q) => $q->active()->select(['id', 'product_id', 'deal_price', 'starts_at', 'ends_at', 'is_active']),
                        'variants:id,product_id,color_id,size_id,sku,barcode,price,stock_quantity,is_active',
                        'variants.color:id,name,hex',
                        'variants.size:id,name,type',
                        'images:id,product_id,color_id,image,sort_order,is_primary',
                        'reviews' => static fn ($q) => $q->approved()->latest()->with('user:id,name'),
                    ]);

                return is_numeric($idOrSlug)
                    ? $query->whereKey((int) $idOrSlug)->firstOrFail()
                    : $query->where('slug', (string) $idOrSlug)->firstOrFail();
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function getRelatedProducts(Product $product, int $limit = 4): Collection
    {
        $limit = max(1, min(12, $limit));

        return CacheVersion::remember(
            'catalog',
            'related_products',
            ['product_id' => $product->id, 'category_id' => $product->category_id, 'limit' => $limit],
            self::DETAIL_CACHE_TTL,
            static function () use ($product, $limit): Collection {
                return Product::query()
                    ->select([
                        'id',
                        'name',
                        'slug',
                        'sku',
                        'image',
                        'price',
                        'discount_price',
                        'featured',
                        'is_available',
                        'stock_quantity',
                        'quantity',
                        'category_id',
                        'brand_id',
                        'is_weighted',
                        'unit_type',
                    ])
                    ->where('category_id', $product->category_id)
                    ->where('id', '!=', $product->id)
                    ->active()
                    ->with([
                        'category:id,name,slug',
                        'brand:id,name,slug',
                        'deals' => static fn ($q) => $q->active()->select(['id', 'product_id', 'deal_price', 'starts_at', 'ends_at', 'is_active']),
                        'variants:id,product_id,color_id,size_id,stock_quantity,is_active',
                        'variants.color:id,name,hex',
                        'images:id,product_id,color_id,image,is_primary,sort_order',
                    ])
                    ->take($limit)
                    ->get();
            }
        );
    }

    /**
     * {@inheritDoc}
     */
    public function autocompleteSearch(string $queryText, int $limit = 6): Collection
    {
        $cleanQuery = trim($queryText);
        if ($cleanQuery === '') {
            return collect();
        }

        $limit = max(1, min(15, $limit));

        return CacheVersion::remember(
            'catalog',
            'autocomplete',
            ['q' => mb_strtolower($cleanQuery), 'limit' => $limit],
            self::LIST_CACHE_TTL,
            function () use ($cleanQuery, $limit): Collection {
                $query = Product::query()
                    ->select([
                        'id',
                        'name',
                        'slug',
                        'image',
                        'price',
                        'discount_price',
                        'category_id',
                    ])
                    ->active()
                    ->with([
                        'category:id,name',
                        'deals' => static fn ($q) => $q->active()->select(['id', 'product_id', 'deal_price', 'starts_at', 'ends_at', 'is_active']),
                    ]);

                $this->applyArabicSearch($query, $cleanQuery);

                return $query->latest('id')->take($limit)->get();
            }
        );
    }

    /**
     * @param  array<string, mixed>  $filters
     * @return array<string, mixed>
     */
    private function normalizeFilters(array $filters, int $perPage, int $page): array
    {
        $rawSort = $this->toNullableString($filters['sort'] ?? null) ?? 'latest';
        $sort = in_array($rawSort, self::ALLOWED_SORTS, true) ? $rawSort : 'latest';

        $rawGender = $this->toNullableString($filters['gender'] ?? null);
        $gender = $rawGender !== null && in_array($rawGender, Gender::values(), true) ? $rawGender : null;

        $rawFit = $this->toNullableString($filters['fit'] ?? null);
        $fit = $rawFit !== null && in_array($rawFit, Fit::values(), true) ? $rawFit : null;

        $rawSearch = $this->toNullableString($filters['search'] ?? ($filters['q'] ?? null));
        $search = $rawSearch !== null ? mb_strtolower($rawSearch) : null;

        return [
            'section_id' => $this->toNullableInt($filters['section_id'] ?? null),
            'section' => $this->toNullableString($filters['section'] ?? null),
            'category_ids' => $this->toIntList($filters['category_ids'] ?? ($filters['category_id'] ?? null)),
            'category' => $this->toNullableString($filters['category'] ?? null),
            'brand_ids' => $this->toIntList($filters['brand_ids'] ?? ($filters['brand_id'] ?? null)),
            'brand' => $this->toNullableString($filters['brand'] ?? null),
            'color_ids' => $this->toIntList($filters['color_ids'] ?? ($filters['color_id'] ?? null)),
            'size_ids' => $this->toIntList($filters['size_ids'] ?? ($filters['size_id'] ?? null)),
            'gender' => $gender,
            'fit' => $fit,
            'season' => $this->toNullableString($filters['season'] ?? null),
            'min_price' => isset($filters['min_price']) && is_numeric($filters['min_price']) ? (float) $filters['min_price'] : null,
            'max_price' => isset($filters['max_price']) && is_numeric($filters['max_price']) ? (float) $filters['max_price'] : null,
            'in_stock' => (bool) ($filters['in_stock'] ?? false),
            'deals_only' => (bool) ($filters['deals_only'] ?? false),
            'featured' => (bool) ($filters['featured'] ?? false),
            'search' => $search,
            'sort' => $sort,
            'per_page' => max(1, min(48, $perPage)),
            'page' => max(1, $page),
        ];
    }

    /**
     * @param  array<string, mixed>  $filters
     */
    private function applyFiltersToQuery(Builder $query, array $filters): void
    {
        if ($filters['section_id'] !== null) {
            $sectionId = $filters['section_id'];
            $query->where(static function (Builder $q) use ($sectionId): void {
                $q->where('section_id', $sectionId)
                    ->orWhereHas('category', static fn (Builder $cat): Builder => $cat->where('section_id', $sectionId));
            });
        } elseif ($filters['section'] !== null) {
            $sectionSlug = $filters['section'];
            $query->where(static function (Builder $q) use ($sectionSlug): void {
                $q->whereHas('section', static fn (Builder $s): Builder => $s->where('slug', $sectionSlug))
                    ->orWhereHas('category.section', static fn (Builder $s): Builder => $s->where('slug', $sectionSlug));
            });
        }

        if ($filters['category_ids'] !== []) {
            $query->whereIn('category_id', $filters['category_ids']);
        } elseif ($filters['category'] !== null) {
            $categorySlug = $filters['category'];
            $query->whereHas('category', static fn (Builder $c): Builder => $c->where('slug', $categorySlug));
        }

        if ($filters['brand_ids'] !== []) {
            $query->whereIn('brand_id', $filters['brand_ids']);
        } elseif ($filters['brand'] !== null) {
            $brandSlug = $filters['brand'];
            $query->whereHas('brand', static fn (Builder $b): Builder => $b->where('slug', $brandSlug));
        }

        if ($filters['color_ids'] !== [] || $filters['size_ids'] !== []) {
            $colorIds = $filters['color_ids'];
            $sizeIds = $filters['size_ids'];
            $inStock = (bool) $filters['in_stock'];

            $query->whereHas('variants', static function (Builder $variantQuery) use ($colorIds, $sizeIds, $inStock): void {
                $variantQuery->where('is_active', true);

                if ($inStock) {
                    $variantQuery->where('stock_quantity', '>', 0);
                }

                if ($colorIds !== []) {
                    $variantQuery->whereIn('color_id', $colorIds);
                }

                if ($sizeIds !== []) {
                    $variantQuery->whereIn('size_id', $sizeIds);
                }
            });
        } elseif ($filters['in_stock']) {
            $query->where(static function (Builder $q): void {
                $q->whereHas('variants', static fn (Builder $variant): Builder => $variant->where('is_active', true)->where('stock_quantity', '>', 0))
                    ->orWhere(static fn (Builder $legacy): Builder => $legacy->whereDoesntHave('variants')->inStock());
            });
        }

        if ($filters['gender'] !== null) {
            $query->where('gender', $filters['gender']);
        }

        if ($filters['fit'] !== null) {
            $query->where('fit', $filters['fit']);
        }

        if ($filters['season'] !== null) {
            $query->where('season', $filters['season']);
        }

        if ($filters['deals_only']) {
            $query->where(static function (Builder $q): void {
                $q->where(static fn (Builder $sub): Builder => $sub->whereNotNull('discount_price')->where('discount_price', '>', 0))
                    ->orWhereHas('deals', static fn (Builder $deal): Builder => $deal->active());
            });
        }

        if ($filters['featured']) {
            $query->where('featured', true);
        }

        $effectivePriceSql = 'COALESCE(NULLIF(discount_price, 0), price)';

        if ($filters['min_price'] !== null) {
            $query->whereRaw("{$effectivePriceSql} > 0")->whereRaw("{$effectivePriceSql} >= ?", [$filters['min_price']]);
        }

        if ($filters['max_price'] !== null) {
            $query->whereRaw("{$effectivePriceSql} > 0")->whereRaw("{$effectivePriceSql} <= ?", [$filters['max_price']]);
        }

        if ($filters['search'] !== null) {
            $this->applyArabicSearch($query, $filters['search']);
        }
    }

    private function applySorting(Builder $query, string $sort): void
    {
        $effectivePriceSql = 'COALESCE(NULLIF(discount_price, 0), price)';

        match ($sort) {
            'price_low', 'price_asc' => $query->orderByRaw("{$effectivePriceSql} ASC")->latest('id'),
            'price_high', 'price_desc' => $query->orderByRaw("{$effectivePriceSql} DESC")->latest('id'),
            'name' => $query->orderBy('name', 'asc'),
            'featured' => $query->orderByDesc('featured')->latest('id'),
            default => $query->latest('id'),
        };
    }

    private function applyArabicSearch(Builder $query, string $queryText): void
    {
        $rawQuery = trim($queryText);
        if ($rawQuery === '') {
            return;
        }

        $escapedPhrase = $this->escapeLike($rawQuery);
        $terms = array_values(array_filter(
            explode(' ', $rawQuery),
            static fn (string $t): bool => mb_strlen(trim($t)) > 0
        ));

        $query->where(function (Builder $q) use ($terms, $escapedPhrase): void {
            $q->where(static function (Builder $sub) use ($escapedPhrase): void {
                $sub->where('name', 'like', "%{$escapedPhrase}%")
                    ->orWhere('description', 'like', "%{$escapedPhrase}%")
                    ->orWhere('sku', 'like', "%{$escapedPhrase}%")
                    ->orWhere('material', 'like', "%{$escapedPhrase}%");
            });

            foreach ($terms as $term) {
                $variants = $this->buildArabicTokenVariants($term);
                if ($variants === []) {
                    continue;
                }

                $q->orWhere(function (Builder $sub) use ($variants): void {
                    foreach ($variants as $variant) {
                        $escaped = $this->escapeLike($variant);
                        $sub->orWhere('name', 'like', "%{$escaped}%")
                            ->orWhere('description', 'like', "%{$escaped}%")
                            ->orWhere('material', 'like', "%{$escaped}%");
                    }
                });
            }
        });
    }

    /**
     * Generate Arabic spelling variants across alef forms (ا/أ/إ/آ) and word endings (ة/ه, ى/ي).
     *
     * @return list<string>
     */
    private function buildArabicTokenVariants(string $term): array
    {
        $term = trim($term);
        if ($term === '') {
            return [];
        }

        $base = str_replace(['أ', 'إ', 'آ'], 'ا', $term);
        $heads = [$term, $base];

        if (mb_strlen($base) > 1 && mb_substr($base, 0, 1) === 'ا') {
            $tail = mb_substr($base, 1);
            $heads[] = 'أ'.$tail;
            $heads[] = 'إ'.$tail;
            $heads[] = 'آ'.$tail;
            $heads[] = 'ا'.$tail;
        }

        $all = [];
        foreach (array_unique($heads) as $head) {
            $all[] = $head;
            $lastChar = mb_substr($head, -1);
            $stem = mb_substr($head, 0, -1);

            if ($lastChar === 'ة' && $stem !== '') {
                $all[] = $stem.'ه';
            } elseif ($lastChar === 'ه' && $stem !== '') {
                $all[] = $stem.'ة';
            } elseif ($lastChar === 'ى' && $stem !== '') {
                $all[] = $stem.'ي';
            } elseif ($lastChar === 'ي' && $stem !== '') {
                $all[] = $stem.'ى';
            }
        }

        return array_values(array_unique($all));
    }

    private function escapeLike(string $value): string
    {
        return str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $value);
    }

    private function toNullableInt(mixed $value): ?int
    {
        if ($value === null || $value === '' || ! is_numeric($value)) {
            return null;
        }

        $intValue = (int) $value;

        return $intValue > 0 ? $intValue : null;
    }

    private function toNullableString(mixed $value): ?string
    {
        if (! is_string($value) && ! is_numeric($value)) {
            return null;
        }

        $trimmed = trim((string) $value);

        return $trimmed !== '' ? $trimmed : null;
    }

    /**
     * @return list<int>
     */
    private function toIntList(mixed $value): array
    {
        if ($value === null || $value === '') {
            return [];
        }

        $items = is_array($value) ? $value : explode(',', (string) $value);
        $ids = [];

        foreach ($items as $item) {
            if (is_numeric($item) && (int) $item > 0) {
                $ids[] = (int) $item;
            }
        }

        $ids = array_values(array_unique($ids));
        sort($ids);

        return $ids;
    }
}
