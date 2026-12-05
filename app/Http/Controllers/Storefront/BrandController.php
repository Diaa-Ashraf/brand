<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\Storefront\FashionDiscoveryService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    public function __construct(
        private readonly FashionDiscoveryService $fashionDiscoveryService
    ) {}

    public function index(): View
    {
        $brands = $this->fashionDiscoveryService->listBrands();

        return view('storefront.brands.index', compact('brands'));
    }

    public function show(Request $request, string $slug): View
    {
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $sort = $this->scalarQuery($request, 'sort', 'latest');
        $allowedSorts = ['latest', 'price_low', 'price_high', 'name', 'featured'];
        if (! in_array($sort, $allowedSorts, true)) {
            $sort = 'latest';
        }

        $data = $this->fashionDiscoveryService->getBrandDetail($slug, $page, $sort);
        $brand = $data['brand'];
        $products = $this->rebindPaginator($data['products'], $request);

        return view('storefront.brands.show', compact('brand', 'products', 'sort'));
    }
}
