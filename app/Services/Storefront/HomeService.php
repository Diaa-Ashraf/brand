<?php

declare(strict_types=1);

namespace App\Services\Storefront;

use App\Models\Banner;
use App\Models\Branch;
use App\Models\Brand;
use App\Models\Bundle;
use App\Models\Category;
use App\Models\Collection as FashionCollection;
use App\Models\Deal;
use App\Models\HeroCard;
use App\Models\Lookbook;
use App\Models\Product;
use App\Models\Section;
use App\Support\CacheVersion;
use Illuminate\Database\Eloquent\Builder;

class HomeService
{
    private const CACHE_TTL = 1800;

    /**
     * @var list<string>
     */
    private const PRODUCT_COLUMNS = [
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
        'section_id',
    ];

    /**
     * Fetch cached storefront fashion homepage sections and highlights.
     *
     * @return array<string, mixed>
     */
    public function getHomeData(): array
    {
        $banners = CacheVersion::remember('banners', 'home_list', ['limit' => 5], self::CACHE_TTL, static function () {
            return Banner::select(['id', 'title', 'description', 'image', 'url', 'position'])
                ->where('status', true)
                ->latest('id')
                ->take(5)
                ->get();
        });

        $heroCards = CacheVersion::remember('hero_cards', 'home_list', ['limit' => 10], self::CACHE_TTL, static function () {
            return HeroCard::select(['id', 'title', 'subtitle', 'image', 'url', 'link_text', 'badge_text', 'order'])
                ->active()
                ->ordered()
                ->take(10)
                ->get();
        });

        $sections = CacheVersion::remember('sections', 'home_list', ['limit' => 6], self::CACHE_TTL, static function () {
            return Section::select(['id', 'name', 'slug', 'description', 'image', 'sort_order'])
                ->active()
                ->ordered()
                ->take(6)
                ->get();
        });

        $brands = CacheVersion::remember('brands', 'home_list', ['limit' => 12], self::CACHE_TTL, static function () {
            return Brand::select(['id', 'name', 'slug', 'logo', 'sort_order'])
                ->active()
                ->ordered()
                ->take(12)
                ->get();
        });

        $categories = CacheVersion::remember('categories', 'home_list', ['limit' => 8], self::CACHE_TTL, static function () {
            return Category::select(['id', 'section_id', 'name', 'slug', 'image', 'sort_order'])
                ->active()
                ->ordered()
                ->take(8)
                ->get();
        });

        $deals = CacheVersion::remember('deals', 'home_list', ['limit' => 4], self::CACHE_TTL, function () {
            return Deal::select(['id', 'product_id', 'discount_percent', 'original_price', 'deal_price', 'badge_text', 'starts_at', 'ends_at'])
                ->active()
                ->whereHas('product', static fn ($pq) => $pq->active())
                ->with(['product' => function ($q): void {
                    $q->select(self::PRODUCT_COLUMNS)
                        ->active()
                        ->with($this->homeProductRelations());
                }])
                ->ordered()
                ->take(4)
                ->get();
        });

        $featuredProducts = CacheVersion::remember('products', 'home_featured', ['limit' => 4], self::CACHE_TTL, function () {
            return Product::query()
                ->select(self::PRODUCT_COLUMNS)
                ->featured()
                ->with($this->homeProductRelations())
                ->latest('id')
                ->take(4)
                ->get();
        });

        $latestProducts = CacheVersion::remember('products', 'home_latest', ['limit' => 8], self::CACHE_TTL, function () {
            return $this->homeProductQuery()
                ->latest('id')
                ->take(8)
                ->get();
        });

        $bundles = CacheVersion::remember('bundles', 'home_list', ['limit' => 4], self::CACHE_TTL, static function () {
            return Bundle::select(['id', 'name', 'description', 'image', 'original_total', 'bundle_price', 'discount_percent', 'is_active', 'starts_at', 'ends_at'])
                ->active()
                ->ordered()
                ->take(4)
                ->get();
        });

        $branches = CacheVersion::remember('branches', 'home_list', [], self::CACHE_TTL, static function () {
            return Branch::select(['id', 'name', 'address', 'phone', 'whatsapp', 'working_hours', 'google_maps_url', 'image'])
                ->active()
                ->ordered()
                ->get();
        });

        $collections = CacheVersion::remember('collections', 'home_list', ['limit' => 2], self::CACHE_TTL, static function () {
            return FashionCollection::select(['id', 'section_id', 'name', 'slug', 'season', 'description', 'image', 'sort_order'])
                ->currentlyValid()
                ->with('section:id,name,slug')
                ->withCount(['products as active_products_count' => static fn ($q) => $q->active()])
                ->ordered()
                ->take(2)
                ->get();
        });

        $featuredLookbook = CacheVersion::remember('lookbooks', 'home_featured', [], self::CACHE_TTL, static function (): ?Lookbook {
            return Lookbook::select(['id', 'collection_id', 'title', 'slug', 'subtitle', 'description', 'image', 'sort_order'])
                ->active()
                ->with([
                    'collection:id,name,slug,season',
                    'items' => static function ($iq): void {
                        $iq->select(['id', 'lookbook_id', 'product_id', 'note', 'sort_order'])
                            ->whereHas('product', static fn ($pq) => $pq->active())
                            ->orderBy('sort_order', 'asc')
                            ->with([
                                'product:id,name,slug,image,price,discount_price,category_id,brand_id,is_available,stock_quantity,quantity',
                                'product.brand:id,name,slug',
                                'product.category:id,name,slug',
                                'product.deals' => static fn ($dq) => $dq->select(['id', 'product_id', 'deal_price', 'is_active', 'starts_at', 'ends_at'])->active(),
                            ]);
                    },
                ])
                ->ordered()
                ->first();
        });

        return compact(
            'banners',
            'heroCards',
            'sections',
            'brands',
            'categories',
            'deals',
            'featuredProducts',
            'latestProducts',
            'bundles',
            'branches',
            'collections',
            'featuredLookbook'
        );
    }

    /**
     * Render and cache the stateless public homepage sections HTML fragment.
     */
    public function getRenderedSectionsHtml(): string
    {
        $modules = ['banners', 'hero_cards', 'sections', 'brands', 'categories', 'deals', 'products', 'bundles', 'branches', 'collections', 'lookbooks', 'settings'];
        $versionFingerprint = [
            'locale' => app()->getLocale(),
            'base_url' => url('/'),
        ];

        foreach ($modules as $module) {
            $versionFingerprint["v_{$module}"] = CacheVersion::getVersion($module);
        }

        return (string) CacheVersion::remember('home', 'sections_html', $versionFingerprint, self::CACHE_TTL, function (): string {
            return view('storefront.partials.home-sections', $this->getHomeData())->render();
        });
    }

    private function homeProductQuery(): Builder
    {
        return Product::query()
            ->select(self::PRODUCT_COLUMNS)
            ->active()
            ->with($this->homeProductRelations());
    }

    /**
     * @return array<string|int, mixed>
     */
    private function homeProductRelations(): array
    {
        return [
            'category:id,name,slug',
            'brand:id,name,slug',
            'deals' => static fn ($dq) => $dq->select(['id', 'product_id', 'deal_price', 'is_active', 'starts_at', 'ends_at'])->active(),
            'variants:id,product_id,color_id,size_id,stock_quantity,is_active',
            'variants.color:id,name,hex',
            'images:id,product_id,color_id,image,is_primary,sort_order',
        ];
    }
}
