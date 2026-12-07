<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Resources\Storefront\Product\QuickViewProductResource;
use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use App\Services\CouponService;
use App\Services\Storefront\FashionDiscoveryService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function __construct(
        private readonly ProductCatalogRepositoryInterface $catalogRepository,
        private readonly CouponService $couponService,
        private readonly FashionDiscoveryService $discoveryService,
    ) {}

    /**
     * Display the shop catalog with fashion multi-filters, sorting, and pagination.
     */
    public function shop(Request $request): View
    {
        $sort = $this->scalarQuery($request, 'sort', 'latest');

        $filters = [
            'section_id' => $request->input('section_id'),
            'section' => $request->input('section'),
            'category_id' => $request->input('category_id'),
            'category_ids' => $request->input('categories'),
            'category' => $request->input('category'),
            'brand_id' => $request->input('brand_id'),
            'brand_ids' => $request->input('brands'),
            'brand' => $request->input('brand'),
            'color_id' => $request->input('color_id'),
            'color_ids' => $request->input('colors'),
            'size_id' => $request->input('size_id'),
            'size_ids' => $request->input('sizes'),
            'gender' => $request->input('gender'),
            'fit' => $request->input('fit'),
            'season' => $request->input('season'),
            'min_price' => $request->input('min_price'),
            'max_price' => $request->input('max_price'),
            'deals_only' => $request->boolean('deals_only'),
            'in_stock' => $request->boolean('in_stock'),
            'featured' => $request->boolean('featured'),
            'search' => $this->scalarQuery($request, 'search', $this->scalarQuery($request, 'q')),
            'sort' => $sort,
        ];

        $shopContentHtml = $this->discoveryService->getRenderedShopHtml(
            $filters,
            $sort,
            max(1, (int) $request->integer('page', 1)),
            $request->url(),
            $request->except('page'),
        );

        return view('storefront.products.shop', ['shopContentHtml' => $shopContentHtml]);
    }

    /**
     * Display a specific product details page with variants and size guide.
     */
    public function show(int|string $id): View
    {
        $product = $this->catalogRepository->findActiveProduct($id);
        $relatedProducts = $this->catalogRepository->getRelatedProducts($product, 4);
        $availableCoupons = $this->couponService->getActiveCouponsForProduct($product->id, $product->category_id);

        return view('storefront.products.show', compact('product', 'relatedProducts', 'availableCoupons'));
    }

    /**
     * Return cached product variant & gallery JSON for the quick-view modal.
     */
    public function quickView(int|string $id): JsonResponse
    {
        $product = $this->catalogRepository->findActiveProduct($id);

        return QuickViewProductResource::make($product)->response();
    }
}
