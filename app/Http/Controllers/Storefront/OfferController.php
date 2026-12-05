<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\Storefront\FashionDiscoveryService;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OfferController extends Controller
{
    public function __construct(
        private readonly FashionDiscoveryService $discoveryService
    ) {}

    /**
     * Display discounted fashion items, deals, bundles, and active magazine editions.
     */
    public function index(Request $request): View
    {
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $data = $this->discoveryService->getOffersPageData($page, 12);
        $data['discountedProducts'] = $this->rebindPaginator($data['discountedProducts'], $request);

        return view('storefront.offers.index', $data);
    }
}
