<?php

declare(strict_types=1);

namespace App\Providers;

use App\Support\CacheVersion;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(\App\Services\SettingsService::class, function () {
            return new \App\Services\SettingsService;
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Model::shouldBeStrict(! app()->isProduction());

        \App\Models\Setting::observe(\App\Observers\SettingObserver::class);
        \App\Models\Product::observe(\App\Observers\ProductObserver::class);
        \App\Models\ProductVariant::observe(\App\Observers\Product\ProductVariantObserver::class);
        \App\Models\ProductImage::observe(\App\Observers\Product\ProductImageObserver::class);
        \App\Models\Category::observe(\App\Observers\CategoryObserver::class);
        \App\Models\Banner::observe(\App\Observers\BannerObserver::class);
        \App\Models\Deal::observe(\App\Observers\DealObserver::class);
        \App\Models\Bundle::observe(\App\Observers\BundleObserver::class);
        \App\Models\Branch::observe(\App\Observers\BranchObserver::class);
        \App\Models\Magazine::observe(\App\Observers\MagazineObserver::class);
        \App\Models\Section::observe(\App\Observers\Section\SectionObserver::class);
        \App\Models\Brand::observe(\App\Observers\Brand\BrandObserver::class);
        \App\Models\ReturnRequest::observe(\App\Observers\Order\ReturnRequestObserver::class);
        \App\Models\Collection::observe(\App\Observers\Collection\CollectionObserver::class);
        \App\Models\Lookbook::observe(\App\Observers\Lookbook\LookbookObserver::class);
        \App\Models\LookbookItem::observe(\App\Observers\Lookbook\LookbookItemObserver::class);
        \App\Models\Color::observe(\App\Observers\Attribute\ColorObserver::class);
        \App\Models\Size::observe(\App\Observers\Attribute\SizeObserver::class);
        \App\Models\SizeGuide::observe(\App\Observers\SizeGuide\SizeGuideObserver::class);

        // Implicitly grant 'super_admin' all permissions
        \Illuminate\Support\Facades\Gate::before(function ($user, $ability) {
            return $user->hasRole('super_admin') ? true : null;
        });

        // Rate Limiting for checkout & coupons
        \Illuminate\Support\Facades\RateLimiter::for('checkout', function (\Illuminate\Http\Request $request) {
            return \Illuminate\Cache\RateLimiting\Limit::perMinute(20)->by($request->ip());
        });

        \Illuminate\Support\Facades\RateLimiter::for('coupon-apply', function (\Illuminate\Http\Request $request) {
            return \Illuminate\Cache\RateLimiting\Limit::perMinute(20)->by($request->ip());
        });

        // Share global categories with site header
        view()->composer('layouts.site-sections.header', function ($view) {
            $siteNavCategories = CacheVersion::remember('categories', 'site_nav', [], 1800, function () {
                return \App\Models\Category::select(['id', 'name', 'slug', 'image'])
                    ->active()
                    ->withCount('activeProducts')
                    ->ordered()
                    ->get();
            });
            $view->with('siteNavCategories', $siteNavCategories);
        });

        // Share storefront navigation categories across header and mobile menu without duplicate queries
        view()->composer(['components.storefront.layout.header', 'components.storefront.layout.mobile-menu'], function ($view) {
            $storefrontNavCategories = CacheVersion::remember('categories', 'storefront_nav', [], 3600, function () {
                return \App\Models\Category::select(['id', 'name', 'slug'])
                    ->active()
                    ->withCount('activeProducts')
                    ->ordered()
                    ->limit(8)
                    ->get();
            });
            $view->with('storefrontNavCategories', $storefrontNavCategories);
        });
    }
}
