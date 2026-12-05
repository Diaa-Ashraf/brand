<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __construct(
        private readonly ProductCatalogRepositoryInterface $catalogRepository
    ) {}

    /**
     * Display the full search results page.
     */
    public function index(Request $request): View
    {
        $queryText = trim($this->scalarQuery($request, 'q', $this->scalarQuery($request, 'search')));

        $filters = [
            'search' => $queryText,
            'category_id' => $request->input('category_id'),
            'brand_id' => $request->input('brand_id'),
            'color_id' => $request->input('color_id'),
            'size_id' => $request->input('size_id'),
            'sort' => $this->scalarQuery($request, 'sort', 'latest'),
        ];

        $cachedProducts = $this->catalogRepository->filterCatalog($filters, 20, max(1, (int) $request->integer('page', 1)));
        $products = $this->rebindPaginator($cachedProducts, $request);

        return view('storefront.search', compact('products', 'queryText'));
    }

    /**
     * Live search autocomplete returning matching items as JSON.
     */
    public function autocomplete(Request $request): JsonResponse
    {
        $queryText = trim($this->scalarQuery($request, 'q', $this->scalarQuery($request, 'search')));

        if (mb_strlen($queryText) < 1) {
            return response()->json(['results' => []]);
        }

        $products = $this->catalogRepository->autocompleteSearch($queryText, 6)
            ->map(static function ($product): array {
                $price = (float) ($product->final_price ?? $product->price);

                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'price' => $price <= 0 ? 'السعر حسب الاستفسار' : format_currency($price),
                    'image_url' => $product->image_url ?? asset('assets/site/img/horus-product-placeholder.svg'),
                    'category' => $product->category?->name ?? 'أزياء حورس',
                    'url' => route('product.details', $product->slug ?? $product->id),
                ];
            });

        return response()->json(['results' => $products]);
    }
}
