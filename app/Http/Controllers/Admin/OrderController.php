<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreAdminOrderRequest;
use App\Http\Requests\Admin\UpdateOrderStatusRequest;
use App\Services\OrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OrderController extends Controller
{
    public function __construct(
        protected OrderService $orderService
    ) {}

    public function create(): View
    {
        return view('admin.orders.create', $this->orderService->getManualCreateFormData());
    }

    public function store(StoreAdminOrderRequest $request): RedirectResponse
    {
        $order = $this->orderService->createManualOrder($request->validated());

        return redirect()
            ->route('admin.orders.show', $order->id)
            ->with('success', __('تم تسجيل الطلب اليدوي بنجاح برقم: ').$order->public_order_id);
    }

    public function index(Request $request): View
    {
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $filters = [
            'status' => $this->scalarQuery($request, 'status'),
            'delivery_type' => $this->scalarQuery($request, 'delivery_type'),
            'payment_method' => $this->scalarQuery($request, 'payment_method'),
            'search' => $this->scalarQuery($request, 'search'),
        ];

        $data = $this->orderService->paginateAdminOrders($filters, 15, $page);
        $orders = $this->rebindPaginator($data['orders'], $request);
        $branches = $data['branches'];

        return view('admin.orders.index', compact('orders', 'branches'));
    }

    public function show(int $id): View
    {
        $order = $this->orderService->findAdminOrder($id);

        return view('admin.orders.show', compact('order'));
    }

    public function updateStatus(UpdateOrderStatusRequest $request, int $id): RedirectResponse|JsonResponse
    {
        $order = $this->orderService->updateAdminOrderStatus($id, (string) $request->status, $request->cancel_reason);

        if ($request->wantsJson() || $request->ajax() || $request->header('Accept') === 'application/json') {
            $statusColors = [
                'under_review' => 'bg-accent-100 text-charcoal-heading border-accent-300 font-bold',
                'pending' => 'bg-accent-100 text-charcoal-heading border-accent-300 font-bold',
                'confirmed' => 'bg-secondary-50 text-secondary-700 border-secondary-200 font-bold',
                'processing' => 'bg-accent-100 text-charcoal-heading border-accent-300 font-bold',
                'ready_for_pickup' => 'bg-accent-100 text-charcoal-heading border-accent-300 font-bold',
                'on_the_way' => 'bg-primary-50 text-primary-700 border-primary-200 font-bold',
                'shipped' => 'bg-primary-50 text-primary-700 border-primary-200 font-bold',
                'delivered' => 'bg-secondary-100 text-secondary-800 border-secondary-300 font-bold',
                'cancelled' => 'bg-rose-100 text-rose-900 border-rose-300 font-bold',
            ];
            $statusLabels = [
                'under_review' => 'قيد المراجعة',
                'pending' => 'قيد الانتظار',
                'confirmed' => 'تم التأكيد',
                'processing' => 'قيد التجهيز',
                'ready_for_pickup' => 'جاهز للاستلام',
                'on_the_way' => 'في الطريق مع المندوب',
                'shipped' => 'تم الشحن',
                'delivered' => 'تم التسليم بنجاح',
                'cancelled' => 'ملغي',
            ];

            return response()->json([
                'success' => true,
                'message' => __('تم تحديث حالة الطلب إلى (:status) بنجاح ومزامنة المخزون.', ['status' => $statusLabels[$order->status] ?? $order->status]),
                'status' => $order->status,
                'status_label' => $statusLabels[$order->status] ?? $order->status,
                'color_class' => $statusColors[$order->status] ?? 'bg-canvas-subtle text-charcoal-heading border-surface-border',
            ]);
        }

        return redirect()->back()->with('success', __('تم تحديث حالة الطلب بنجاح ومزامنة المخزون تلقائياً.'));
    }

    public function destroy(int $id): RedirectResponse
    {
        $this->orderService->deleteAdminOrder($id);

        return redirect()->route('admin.orders.index')->with('success', __('تم حذف الطلب واسترجاع المخزون بنجاح.'));
    }
}
