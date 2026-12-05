<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Services\CartService;
use App\Services\OrderService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OrderController extends Controller
{
    public function __construct(
        protected CartService $cartService,
        protected OrderService $orderService
    ) {}

    /**
     * Display a paginated listing of the authenticated user's orders.
     */
    public function index(Request $request): View
    {
        $status = $this->scalarQuery($request, 'status');
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));

        $orders = $this->rebindPaginator(
            $this->orderService->listForCustomer((int) auth()->id(), $status, 10, $page),
            $request
        );

        return view('storefront.orders.index', compact('orders', 'status'));
    }

    /**
     * Display a specific order with visual lifecycle timeline.
     */
    public function show(string $id): View
    {
        $order = $this->orderService->findForCustomer((int) auth()->id(), $id);

        return view('storefront.orders.show', compact('order'));
    }

    /**
     * Re-order items from a past order with 1 click.
     */
    public function reorder(string $id): RedirectResponse
    {
        $addedCount = $this->orderService->reorderToCart((int) auth()->id(), $id, $this->cartService);

        if ($addedCount > 0) {
            return redirect()->route('cart')->with('success', "تمت إضافة {$addedCount} من منتجات طلبك السابق إلى السلة بنجاح.");
        }

        return redirect()->back()->with('error', 'عذراً، المنتجات في هذا الطلب غير متوفرة حالياً في المخزون.');
    }

    /**
     * Public order tracking page (No login required).
     */
    public function track(Request $request, ?string $publicOrderId = null): View
    {
        $searchTerm = trim((string) ($publicOrderId ?: $request->input('q', $request->input('order_id', ''))));
        $searched = $searchTerm !== '';
        $order = $searched ? $this->orderService->findForTracking($searchTerm) : null;

        return view('storefront.orders.track', compact('order', 'searchTerm', 'searched'));
    }
}
