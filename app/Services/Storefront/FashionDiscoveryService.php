<?php

declare(strict_types=1);

namespace App\Services\Storefront;

use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use App\Models\Brand;
use App\Models\Bundle;
use App\Models\Collection as FashionCollection;
use App\Models\Deal;
use App\Models\Lookbook;
use App\Models\Magazine;
use App\Models\Product;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class FashionDiscoveryService
{
    private const CACHE_TTL = 900;

    /**
     * @var list<string>
     */
    private const PRODUCT_COLUMNS = [
        'products.id',
        'products.name',
        'products.slug',
        'products.sku',
        'products.image',
        'products.price',
        'products.discount_price',
        'products.featured',
        'products.is_available',
        'products.stock_quantity',
        'products.quantity',
        'products.category_id',
        'products.brand_id',
        'products.section_id',
    ];

    public function __construct(
        private readonly ProductCatalogRepositoryInterface $catalogRepository
    ) {}

    public function listBrands(): Collection
    {
        return CacheVersion::remember('brands', 'storefront_index', [], self::CACHE_TTL, static function (): Collection {
            return Brand::select(['id', 'name', 'slug', 'description', 'logo', 'website', 'sort_order'])
                ->active()
                ->withCount(['products as active_products_count' => static fn ($q) => $q->active()])
                ->ordered()
                ->get();
        });
    }

    /**
     * @return array{brand: Brand, products: LengthAwarePaginator}
     */
    public function getBrandDetail(string $slug, int $page = 1, string $sort = 'latest'): array
    {
        $brand = CacheVersion::remember('brands', 'storefront_show', ['slug' => $slug], self::CACHE_TTL, static function () use ($slug): Brand {
            return Brand::select(['id', 'name', 'slug', 'description', 'logo', 'website'])
                ->active()
                ->where('slug', $slug)
                ->firstOrFail();
        });

        $products = $this->catalogRepository->filterCatalog([
            'brand_id' => $brand->id,
            'sort' => $sort,
        ], 12, $page);

        return compact('brand', 'products');
    }

    public function listCollections(): Collection
    {
        return CacheVersion::remember('collections', 'storefront_index', [], self::CACHE_TTL, static function (): Collection {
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
            ])
                ->currentlyValid()
                ->with('section:id,name,slug')
                ->withCount(['products as active_products_count' => static fn ($q) => $q->active()])
                ->ordered()
                ->get();
        });
    }

    /**
     * @return array{collection: FashionCollection, products: LengthAwarePaginator}
     */
    public function getCollectionDetail(string $slug, int $page = 1): array
    {
        $collection = CacheVersion::remember('collections', 'storefront_show', ['slug' => $slug], self::CACHE_TTL, static function () use ($slug): FashionCollection {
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
            ])
                ->currentlyValid()
                ->with([
                    'section:id,name,slug',
                    'lookbooks' => static fn ($q) => $q->select(['id', 'collection_id', 'title', 'slug', 'subtitle', 'image', 'sort_order'])->active()->ordered(),
                ])
                ->where('slug', $slug)
                ->firstOrFail();
        });

        $products = CacheVersion::remember(
            'collections',
            'storefront_products',
            ['id' => $collection->id, 'page' => $page],
            self::CACHE_TTL,
            static function () use ($collection, $page): LengthAwarePaginator {
                return $collection->products()
                    ->select(self::PRODUCT_COLUMNS)
                    ->active()
                    ->with([
                        'category:id,name,slug',
                        'brand:id,name,slug',
                        'deals' => static fn ($dq) => $dq->select(['id', 'product_id', 'deal_price', 'is_active', 'starts_at', 'ends_at'])->active(),
                        'variants:id,product_id,color_id,size_id,stock_quantity,is_active',
                        'variants.color:id,name,hex',
                        'images:id,product_id,color_id,image,is_primary,sort_order',
                    ])
                    ->paginate(12, ['*'], 'page', $page);
            }
        );

        return compact('collection', 'products');
    }

    public function listLookbooks(): Collection
    {
        return CacheVersion::remember('lookbooks', 'storefront_index', [], self::CACHE_TTL, static function (): Collection {
            return Lookbook::select(['id', 'collection_id', 'title', 'slug', 'subtitle', 'image', 'sort_order'])
                ->active()
                ->with('collection:id,name,slug,season')
                ->withCount('items')
                ->ordered()
                ->get();
        });
    }

    public function findLookbook(string $slug): Lookbook
    {
        return CacheVersion::remember('lookbooks', 'storefront_show', ['slug' => $slug], self::CACHE_TTL, static function () use ($slug): Lookbook {
            return Lookbook::select(['id', 'collection_id', 'title', 'slug', 'subtitle', 'description', 'image'])
                ->active()
                ->with([
                    'collection:id,name,slug,season',
                    'items' => static function ($iq): void {
                        $iq->select(['id', 'lookbook_id', 'product_id', 'x_percent', 'y_percent', 'note', 'sort_order'])
                            ->whereHas('product', static fn ($pq) => $pq->active())
                            ->with([
                                'product' => static function ($pq): void {
                                    $pq->select([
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
                                    ])
                                        ->active()
                                        ->with([
                                            'category:id,name,slug',
                                            'brand:id,name,slug',
                                            'deals' => static fn ($dq) => $dq->select(['id', 'product_id', 'deal_price', 'is_active', 'starts_at', 'ends_at'])->active(),
                                            'variants:id,product_id,color_id,size_id,sku,price,stock_quantity,is_active',
                                            'variants.color:id,name,hex',
                                            'variants.size:id,name,sort_order',
                                            'images:id,product_id,color_id,image,is_primary,sort_order',
                                        ]);
                                },
                            ]);
                    },
                ])
                ->where('slug', $slug)
                ->firstOrFail();
        });
    }

    /**
     * @return array{activeMagazine: ?Magazine, deals: Collection, bundles: Collection, discountedProducts: LengthAwarePaginator}
     */
    public function getOffersPageData(int $page = 1, int $perPage = 12): array
    {
        return CacheVersion::remember(
            'products',
            'offers_page',
            [
                'page' => $page,
                'per_page' => $perPage,
                'magazines_v' => CacheVersion::getVersion('magazines'),
                'deals_v' => CacheVersion::getVersion('deals'),
                'bundles_v' => CacheVersion::getVersion('bundles'),
                'categories_v' => CacheVersion::getVersion('categories'),
            ],
            self::CACHE_TTL,
            static function () use ($page, $perPage): array {
                $activeMagazine = Magazine::select([
                    'id', 'title', 'slug', 'badge_text', 'subtitle', 'branch_note',
                    'cover_image', 'starts_at', 'ends_at', 'is_active', 'show_countdown', 'sort_order',
                ])
                    ->with([
                        'items' => static fn ($q) => $q->select([
                            'id', 'magazine_id', 'product_id', 'original_price',
                            'deal_price', 'discount_percent', 'badge_text', 'sort_order',
                        ]),
                        'items.product:id,name,slug,image,price,discount_price,category_id,is_available,quantity,stock_quantity',
                        'items.product.category:id,name,slug',
                    ])
                    ->where('is_active', true)
                    ->latest('starts_at')
                    ->first();

                $deals = Deal::select([
                    'id', 'product_id', 'discount_percent', 'original_price',
                    'deal_price', 'badge_text', 'is_active', 'starts_at', 'ends_at', 'sort_order',
                ])
                    ->with([
                        'product:id,name,slug,image,price,discount_price,category_id,is_available,quantity,stock_quantity',
                        'product.category:id,name,slug',
                    ])
                    ->active()
                    ->ordered()
                    ->get();

                $bundles = Bundle::with(['products:id,name,slug,image,price,stock_quantity,quantity'])
                    ->active()
                    ->ordered()
                    ->get();

                $discountedProducts = Product::select([
                    'id', 'name', 'slug', 'image', 'price', 'discount_price',
                    'category_id', 'is_available', 'quantity', 'stock_quantity',
                ])
                    ->with(['category:id,name,slug'])
                    ->where('is_active', true)
                    ->where('is_available', true)
                    ->whereNotNull('discount_price')
                    ->where('discount_price', '>', 0)
                    ->whereRaw('discount_price < price')
                    ->orderBy('sort_order', 'asc')
                    ->orderBy('updated_at', 'desc')
                    ->paginate($perPage, ['*'], 'page', $page);

                return compact('activeMagazine', 'deals', 'bundles', 'discountedProducts');
            }
        );
    }

    /**
     * Render and cache the stateless shop catalog HTML fragment with versioned invalidation.
     *
     * @param  array<string, mixed>  $filters
     * @param  array<string, mixed>  $queryParams
     */
    public function getRenderedShopHtml(array $filters, string $sort, int $page, string $path, array $queryParams): string
    {
        $render = function () use ($filters, $sort, $page, $path, $queryParams): string {
            $cachedProducts = $this->catalogRepository->filterCatalog($filters, 16, $page);
            $products = (clone $cachedProducts)->withPath($path)->appends($queryParams);
            $filterOptions = $this->catalogRepository->getFilterOptions();
            $categories = $filterOptions['categories'];

            return view('storefront.partials.shop-content', compact('products', 'categories', 'filterOptions', 'sort'))->render();
        };

        $searchTerm = is_string($filters['search'] ?? null) ? trim($filters['search']) : '';
        if ($searchTerm !== '') {
            return $render();
        }

        $sortedQuery = $queryParams;
        ksort($sortedQuery);

        $modules = ['catalog', 'products', 'categories', 'brands', 'sections', 'deals', 'settings'];
        $versionFingerprint = [
            'locale' => app()->getLocale(),
            'base_url' => url('/'),
            'path' => $path,
            'page' => $page,
            'sort' => $sort,
            'filters' => $filters,
            'query' => $sortedQuery,
        ];

        foreach ($modules as $module) {
            $versionFingerprint["v_{$module}"] = CacheVersion::getVersion($module);
        }

        return (string) CacheVersion::remember('catalog', 'shop_html', $versionFingerprint, 300, $render);
    }
}
