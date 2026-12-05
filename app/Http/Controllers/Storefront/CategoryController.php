<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function __construct(
        private readonly ProductCatalogRepositoryInterface $catalogRepository
    ) {}

    /**
     * Display a listing of active storefront categories.
     */
    public function index(Request $request): View
    {
        $cachedCategories = $this->catalogRepository->listCategoriesPage(16, max(1, (int) $request->integer('page', 1)));
        $categories = $this->rebindPaginator($cachedCategories, $request);

        return view('storefront.categories.index', compact('categories'));
    }

    /**
     * Display products belonging to a specific category with fashion filters.
     */
    public function show(Request $request, int|string $id): View
    {
        $category = $this->catalogRepository->findActiveCategory($id);
        $sort = $this->scalarQuery($request, 'sort', 'latest');

        $filters = [
            'category_id' => $category->id,
            'brand_id' => $request->input('brand_id'),
            'brand_ids' => $request->input('brands'),
            'color_id' => $request->input('color_id'),
            'color_ids' => $request->input('colors'),
            'size_id' => $request->input('size_id'),
            'size_ids' => $request->input('sizes'),
            'gender' => $request->input('gender'),
            'fit' => $request->input('fit'),
            'deals_only' => $request->boolean('deals_only'),
            'in_stock' => $request->boolean('in_stock'),
            'min_price' => $request->input('min_price'),
            'max_price' => $request->input('max_price'),
            'sort' => $sort,
        ];

        $cachedProducts = $this->catalogRepository->filterCatalog($filters, 12, max(1, (int) $request->integer('page', 1)));
        $products = $this->rebindPaginator($cachedProducts, $request);

        $filterOptions = $this->catalogRepository->getFilterOptions();
        $otherCategories = $filterOptions['categories'];

        return view('storefront.categories.show', compact('category', 'products', 'otherCategories', 'filterOptions', 'sort'));
    }
}
