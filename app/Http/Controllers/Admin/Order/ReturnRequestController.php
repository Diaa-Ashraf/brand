<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Order;

use App\Enums\Order\ReturnStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Order\UpdateReturnRequestStatusRequest;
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
        $status = $this->scalarQuery($request, 'status');
        $search = $this->scalarQuery($request, 'search');
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));

        $returnRequests = $this->rebindPaginator(
            $this->returnRequestService->paginateAdmin(15, $page, $status, $search),
            $request
        );
        $statuses = ReturnStatus::cases();

        return view('admin.returns.index', compact('returnRequests', 'statuses', 'status', 'search'));
    }

    public function show(int $id): View
    {
        $returnRequest = $this->returnRequestService->findForAdmin($id);

        return view('admin.returns.show', compact('returnRequest'));
    }

    public function update(UpdateReturnRequestStatusRequest $request, int $id): RedirectResponse
    {
        $validated = $request->validated();
        $nextStatus = ReturnStatus::from((string) $validated['status']);

        $this->returnRequestService->updateStatus(
            $id,
            $nextStatus,
            $validated['admin_notes'] ?? null
        );

        return redirect()
            ->route('admin.returns.show', $id)
            ->with('success', 'تم تحديث حالة طلب الاسترجاع/الاستبدال بنجاح.');
    }
}
