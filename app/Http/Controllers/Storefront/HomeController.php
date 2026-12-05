<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\Storefront\HomeService;
use Illuminate\Contracts\View\View;

class HomeController extends Controller
{
    public function __construct(
        private readonly HomeService $homeService
    ) {}

    public function index(): View
    {
        return view('storefront.home', [
            'sectionsHtml' => $this->homeService->getRenderedSectionsHtml(),
        ]);
    }
}
