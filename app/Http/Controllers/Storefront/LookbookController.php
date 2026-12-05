<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\Storefront\FashionDiscoveryService;
use Illuminate\Contracts\View\View;

class LookbookController extends Controller
{
    public function __construct(
        private readonly FashionDiscoveryService $fashionDiscoveryService
    ) {}

    public function index(): View
    {
        $lookbooks = $this->fashionDiscoveryService->listLookbooks();

        return view('storefront.lookbook.index', compact('lookbooks'));
    }

    public function show(string $slug): View
    {
        $lookbook = $this->fashionDiscoveryService->findLookbook($slug);

        return view('storefront.lookbook.show', compact('lookbook'));
    }
}
