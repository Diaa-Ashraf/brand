<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\Storefront\FashionDiscoveryService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class CollectionController extends Controller
{
    public function __construct(
        private readonly FashionDiscoveryService $fashionDiscoveryService
    ) {}

    public function index(): View
    {
        $collections = $this->fashionDiscoveryService->listCollections();

        return view('storefront.collections.index', compact('collections'));
    }

    public function show(Request $request, string $slug): View
    {
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $data = $this->fashionDiscoveryService->getCollectionDetail($slug, $page);
        $collection = $data['collection'];
        $products = $this->rebindPaginator($data['products'], $request);

        return view('storefront.collections.show', compact('collection', 'products'));
    }
}
