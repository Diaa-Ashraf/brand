<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Storefront\StoreReturnRequest;
use App\Services\Order\ReturnRequestService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ReturnRequestController extends Controller
{
    public function __construct(
        private readonly ReturnRequestService $returnRequestService
    ) {}

    public function index(Request $request): View
    {
        $userId = (int) auth()->id();
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $returnRequests = $this->rebindPaginator(
            $this->returnRequestService->listForCustomer($userId, 10, $page),
            $request
        );

        return view('storefront.returns.index', compact('returnRequests'));
    }

    public function create(int $id): View
    {
        $order = $this->returnRequestService->getEligibleOrder($id, (int) auth()->id());

        return view('storefront.returns.create', compact('order'));
    }

    public function store(StoreReturnRequest $request, int $id): RedirectResponse
    {
        $returnRequest = $this->returnRequestService->createRequest(
            (int) auth()->id(),
            $id,
            $request->validated()
        );

        return redirect()
            ->route('account.returns.show', $returnRequest->id)
            ->with('success', "تم تقديم طلب {$returnRequest->type->label()} رقم #{$returnRequest->request_number} بنجاح.");
    }

    public function show(int $id): View
    {
        $returnRequest = $this->returnRequestService->findForCustomer($id, (int) auth()->id());

        return view('storefront.returns.show', compact('returnRequest'));
    }
}
