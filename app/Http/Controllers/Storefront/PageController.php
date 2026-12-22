<?php

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Services\SettingsService;
use App\Support\CacheVersion;
use Illuminate\Support\Collection;
use Illuminate\View\View;

class PageController extends Controller
{
    public function __construct(
        private readonly SettingsService $settingsService
    ) {}

    /**
     * Display the Horus Fashion about page and active branch overview.
     */
    public function about(): View
    {
        $branches = $this->getActiveBranches();
        $settings = collect($this->settingsService->all());

        return view('storefront.about', compact('branches', 'settings'));
    }

    /**
     * Display all physical branches with working hours, contact info and maps.
     */
    public function branches(): View
    {
        $branches = $this->getActiveBranches();

        return view('storefront.branches.index', compact('branches'));
    }

    private function getActiveBranches(): Collection
    {
        return CacheVersion::remember('branches', 'active_list', [], 900, static function (): Collection {
            return Branch::select([
                'id',
                'name',
                'slug',
                'address',
                'phone',
                'whatsapp',
                'working_hours',
                'lat',
                'lng',
                'image',
                'google_maps_url',
                'is_active',
                'sort_order',
            ])
                ->where('is_active', true)
                ->orderBy('sort_order', 'asc')
                ->get();
        });
    }

    /**
     * Display Terms & Conditions page.
     */
    public function terms(): View
    {
        return view('storefront.pages.terms');
    }

    /**
     * Display Privacy Policy page.
     */
    public function privacy(): View
    {
        return view('storefront.pages.privacy');
    }

    /**
     * Display Return & Exchange Policy page.
     */
    public function returnPolicy(): View
    {
        return view('storefront.pages.return-policy');
    }

    /**
     * Generate dynamic XML sitemap for search engines.
     */
    public function sitemap(): \Illuminate\Http\Response
    {
        $urls = [];

        // Static Pages
        $staticRoutes = [
            'site.home' => ['priority' => '1.0', 'changefreq' => 'daily'],
            'shop' => ['priority' => '0.9', 'changefreq' => 'daily'],
            'offers.index' => ['priority' => '0.9', 'changefreq' => 'daily'],
            'categories.index' => ['priority' => '0.8', 'changefreq' => 'weekly'],
            'branches.index' => ['priority' => '0.8', 'changefreq' => 'weekly'],
            'pages.about' => ['priority' => '0.7', 'changefreq' => 'monthly'],
            'contact.index' => ['priority' => '0.7', 'changefreq' => 'monthly'],
            'careers.index' => ['priority' => '0.6', 'changefreq' => 'weekly'],
            'pages.terms' => ['priority' => '0.4', 'changefreq' => 'yearly'],
            'pages.privacy' => ['priority' => '0.4', 'changefreq' => 'yearly'],
            'pages.return-policy' => ['priority' => '0.4', 'changefreq' => 'yearly'],
        ];

        foreach ($staticRoutes as $route => $meta) {
            $urls[] = [
                'loc' => route($route),
                'lastmod' => now()->toDateString(),
                'changefreq' => $meta['changefreq'],
                'priority' => $meta['priority'],
            ];
        }

        // Active Categories
        $categories = \App\Models\Category::active()->select(['id', 'updated_at'])->get();
        foreach ($categories as $cat) {
            $urls[] = [
                'loc' => route('category.product', $cat->id),
                'lastmod' => $cat->updated_at ? $cat->updated_at->toDateString() : now()->toDateString(),
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ];
        }

        // Include active quote-only products so search engines can discover the full catalog.
        $products = \App\Models\Product::select(['id', 'slug', 'updated_at'])
            ->where('is_active', true)
            ->latest('updated_at')
            ->take(500)
            ->get();

        foreach ($products as $prod) {
            $urls[] = [
                'loc' => route('product.show', $prod->slug ?: $prod->id),
                'lastmod' => $prod->updated_at ? $prod->updated_at->toDateString() : now()->toDateString(),
                'changefreq' => 'weekly',
                'priority' => '0.7',
            ];
        }

        return response()->view('storefront.pages.sitemap', compact('urls'))
            ->header('Content-Type', 'text/xml');
    }

    /**
     * Serve dynamic robots.txt with rendered sitemap URL.
     */
    public function robots(): \Illuminate\Http\Response
    {
        $content = implode("\n", [
            'User-agent: *',
            'Disallow: /admin/',
            'Disallow: /account/',
            'Disallow: /checkout/',
            'Allow: /',
            '',
            'Sitemap: '.url('/sitemap.xml'),
            '',
        ]);

        return response($content, 200)->header('Content-Type', 'text/plain; charset=UTF-8');
    }

    /**
     * Display the FAQ page.
     */
    public function faq(): \Illuminate\Contracts\View\View
    {
        return view('storefront.pages.faq');
    }
}
