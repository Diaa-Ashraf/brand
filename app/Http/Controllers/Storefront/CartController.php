<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Storefront\AddBundleToCartRequest;
use App\Http\Requests\Storefront\AddLookbookToCartRequest;
use App\Http\Requests\Storefront\AddToCartRequest;
use App\Http\Requests\Storefront\ApplyCouponRequest;
use App\Http\Requests\Storefront\RemoveCartItemRequest;
use App\Http\Requests\Storefront\UpdateCartQuantityRequest;
use App\Models\Branch;
use App\Services\AbandonedCartService;
use App\Services\CartService;
use App\Services\CouponService;
use App\Support\CacheVersion;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class CartController extends Controller
{
    public function __construct(
        protected CartService $cartService,
        protected AbandonedCartService $abandonedCartService
    ) {}

    /**
     * Display the shopping cart page.
     */
    public function index(Request $request, CouponService $couponService): View
    {
        $deliveryType = $this->scalarQuery($request, 'delivery_type', 'delivery');
        $items = $this->cartService->getDetailedItems();
        $totals = $this->cartService->getTotals($deliveryType);
        $branches = CacheVersion::remember('branches', 'checkout_list', [], 1800, static function () {
            return Branch::select(['id', 'name', 'address', 'phone', 'image'])->active()->ordered()->get();
        });

        // Capture abandoned cart snapshot
        if (! empty($items)) {
            $this->abandonedCartService->recordSnapshot($this->cartService->getItems(), $totals, auth()->user());
        }

        $availableCoupons = $couponService->getAvailableCoupons($totals['subtotal']);

        return view('storefront.cart', compact('items', 'totals', 'branches', 'deliveryType', 'availableCoupons'));
    }

    /**
     * Add product to cart via AJAX.
     */
    public function add(AddToCartRequest $request, int $id): JsonResponse
    {
        $validated = $request->validated();
        $quantity = max(1, (int) ($validated['quantity'] ?? 1));
        $notes = $validated['notes'] ?? null;
        $variantId = isset($validated['variant_id']) ? (int) $validated['variant_id'] : null;

        $result = $this->cartService->addProduct($id, $quantity, $notes, $variantId);

        if ($result['success']) {
            $this->abandonedCartService->recordSnapshot(
                $this->cartService->getItems(),
                $this->cartService->getTotals(),
                auth()->user()
            );
        }

        return response()->json($result, $result['success'] ? 200 : 422);
    }

    /**
     * Add all available pieces of a lookbook to cart via AJAX.
     */
    public function addLookbook(AddLookbookToCartRequest $request, int $lookbookId): JsonResponse
    {
        $validated = $request->validated();
        $normalizedSelections = [];

        foreach ($validated['variants'] ?? [] as $productId => $variantId) {
            $normalizedSelections[(int) $productId] = $variantId !== null ? (int) $variantId : null;
        }

        $result = $this->cartService->addLookbook($lookbookId, $normalizedSelections);

        if ($result['success']) {
            $this->abandonedCartService->recordSnapshot(
                $this->cartService->getItems(),
                $this->cartService->getTotals(),
                auth()->user()
            );
        }

        return response()->json($result, $result['success'] ? 200 : 422);
    }

    /**
     * Add bundle to cart via AJAX.
     */
    public function addBundle(AddBundleToCartRequest $request): JsonResponse
    {
        $bundleId = (int) $request->validated('bundle_id');
        $result = $this->cartService->addBundle($bundleId);

        if ($result['success']) {
            $this->abandonedCartService->recordSnapshot(
                $this->cartService->getItems(),
                $this->cartService->getTotals(),
                auth()->user()
            );
        }

        return response()->json($result, $result['success'] ? 200 : 422);
    }

    /**
     * Update item quantity via AJAX.
     */
    public function updateQuantity(UpdateCartQuantityRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $itemKey = (string) $validated['key'];
        $quantity = (int) $validated['quantity'];

        $result = $this->cartService->updateQuantity($itemKey, $quantity);

        if ($result['success']) {
            $this->abandonedCartService->recordSnapshot(
                $this->cartService->getItems(),
                $result['totals'],
                auth()->user()
            );
            $result['cart_count'] = $this->cartService->getCount();
        }

        return response()->json($result, $result['success'] ? 200 : 422);
    }

    /**
     * Remove item from cart via AJAX.
     */
    public function removeItem(RemoveCartItemRequest $request): JsonResponse
    {
        $itemKey = (string) $request->validated('key');
        $result = $this->cartService->removeItem($itemKey);

        $this->abandonedCartService->recordSnapshot(
            $this->cartService->getItems(),
            $result['totals'],
            auth()->user()
        );

        return response()->json($result);
    }

    /**
     * Clear all items from cart.
     */
    public function clearCart(Request $request): JsonResponse|RedirectResponse
    {
        $this->cartService->clear();

        if ($request->expectsJson() || $request->ajax()) {
            return response()->json([
                'success' => true,
                'message' => __('تم تفريغ سلة المشتريات بالكامل.'),
                'cart_count' => 0,
                'totals' => $this->cartService->getTotals(),
            ]);
        }

        return redirect()->route('cart')->with('status', __('تم تفريغ السلة بنجاح.'));
    }

    /**
     * Get live cart count.
     */
    public function getCount(): JsonResponse
    {
        return response()->json([
            'count' => $this->cartService->getCount(),
        ]);
    }

    /**
     * Get complete cart payload (items, totals, count) for drawer and AJAX components.
     */
    public function getPayload(Request $request): JsonResponse
    {
        $deliveryType = $this->scalarQuery($request, 'delivery_type', 'delivery');
        $items = $this->cartService->getDetailedItems();
        $totals = $this->cartService->getTotals($deliveryType);

        return response()->json([
            'success' => true,
            'items' => $items,
            'totals' => $totals,
            'cart_count' => $this->cartService->getCount(),
            'count' => $this->cartService->getCount(),
        ]);
    }

    /**
     * Apply a discount coupon to the cart.
     */
    public function applyCoupon(ApplyCouponRequest $request, CouponService $couponService): JsonResponse
    {
        $validated = $request->validated();
        $code = (string) $validated['coupon_code'];
        $productId = isset($validated['product_id']) ? (int) $validated['product_id'] : null;

        if ($productId) {
            $this->cartService->ensureProductInCartForCoupon($productId);
        }

        $totals = $this->cartService->getTotals();
        $subtotal = (float) $totals['subtotal'];

        if ($subtotal <= 0) {
            return response()->json([
                'success' => false,
                'message' => __('السلة فارغة، يرجى إضافة منتج أولاً لتطبيق الخصم.'),
            ], 422);
        }

        $result = $couponService->validateCoupon(
            $code,
            $subtotal,
            auth()->id(),
            null,
            $this->cartService->getItems()
        );

        if (! $result['valid']) {
            return response()->json([
                'success' => false,
                'message' => $result['message'],
            ], 422);
        }

        $this->cartService->applyCoupon($code, (float) $result['discount']);
        $newTotals = $this->cartService->getTotals();

        return response()->json([
            'success' => true,
            'message' => $result['message'],
            'discount' => $result['discount'],
            'totals' => $newTotals,
            'cart_count' => $this->cartService->getCount(),
            'items' => $this->cartService->getDetailedItems(),
        ]);
    }

    /**
     * Remove the currently applied coupon.
     */
    public function removeCoupon(): JsonResponse
    {
        $this->cartService->removeCoupon();

        return response()->json([
            'success' => true,
            'message' => __('تم إلغاء تفعيل الكوبون بنجاح.'),
            'totals' => $this->cartService->getTotals(),
        ]);
    }
}
