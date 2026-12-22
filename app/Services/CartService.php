<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Bundle;
use App\Models\Lookbook;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\Session;

class CartService
{
    protected string $sessionKey = 'horus_cart';

    /**
     * Get all items currently in cart
     */
    public function getItems(): array
    {
        return Session::get($this->sessionKey, []);
    }

    /**
     * Add a product (or specific color/size variant) to cart.
     */
    public function addProduct(
        int $productId,
        int $quantity = 1,
        ?string $notes = null,
        ?int $variantId = null
    ): array {
        $product = Product::with('deals')->active()->find($productId);

        if (! $product) {
            return [
                'success' => false,
                'message' => __('المنتج غير متوفر حالياً أو الكمية نفدت.'),
            ];
        }

        $variant = null;
        if ($variantId !== null) {
            $variant = ProductVariant::with(['color:id,name,hex', 'size:id,name'])
                ->active()
                ->where('product_id', $product->id)
                ->find($variantId);

            if (! $variant) {
                return [
                    'success' => false,
                    'message' => __('اللون أو المقاس المختار غير متاح حالياً.'),
                ];
            }
        } else {
            $activeVariants = ProductVariant::with(['color:id,name,hex', 'size:id,name'])
                ->active()
                ->where('product_id', $product->id)
                ->get();

            if ($activeVariants->count() > 1) {
                return [
                    'success' => false,
                    'message' => __('يرجى اختيار اللون والمقاس المطلوبين أولاً.'),
                ];
            }

            if ($activeVariants->count() === 1) {
                $variant = $activeVariants->first();
            }
        }

        if ($variant !== null) {
            return $this->addVariantToCart($product, $variant, $quantity, $notes);
        }

        if ((float) $product->final_price <= 0) {
            return [
                'success' => false,
                'message' => __('سعر هذه القطعة غير متاح حالياً. تواصل معنا للاستفسار قبل الطلب.'),
            ];
        }

        if (! $product->is_available || $product->available_stock < 1) {
            return [
                'success' => false,
                'message' => __('المنتج غير متوفر حالياً أو الكمية نفدت.'),
            ];
        }

        $portionType = 'piece';
        $portionLabel = 'قطعة';
        $unitPrice = (float) $product->final_price;

        $cart = $this->getItems();

        $suffix = ! empty($notes) ? '_'.md5(trim($notes)) : '';

        $key = 'product_'.$productId.$suffix;
        $currentQty = isset($cart[$key]) ? (int) $cart[$key]['quantity'] : 0;
        $newQty = $currentQty + $quantity;

        if ($product->available_stock <= 5 && $newQty > 1) {
            return [
                'success' => false,
                'message' => __('عذراً، هذا المنتج ذو كمية محدودة في المخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.'),
            ];
        }

        if ($newQty > $product->available_stock) {
            return [
                'success' => false,
                'message' => __('الكمية المتاحة في المخزون هي :count فقط.', ['count' => $product->available_stock]),
            ];
        }

        $cart[$key] = [
            'type' => 'product',
            'id' => $product->id,
            'variant_id' => null,
            'color_name' => null,
            'size_name' => null,
            'variant_sku' => null,
            'variant_hex' => null,
            'name' => $product->name,
            'price' => $unitPrice,
            'original_price' => (float) $product->price,
            'image' => $product->image_url,
            'quantity' => $newQty,
            'portion_type' => $portionType,
            'portion_label' => $portionLabel,
            'notes' => $notes ? trim($notes) : null,
            'available_stock' => (int) $product->available_stock,
            'is_limited_stock' => $product->available_stock <= 5,
            'total' => $unitPrice * $newQty,
        ];

        Session::put($this->sessionKey, $cart);

        return [
            'success' => true,
            'message' => __('تمت إضافة :name (:portion) إلى السلة بنجاح.', ['name' => $product->name, 'portion' => $portionLabel]),
            'cart_count' => $this->getCount(),
            'item' => $cart[$key],
        ];
    }

    private function addVariantToCart(Product $product, ProductVariant $variant, int $quantity, ?string $notes = null): array
    {
        $variant->setRelation('product', $product);
        $variantStock = (int) $variant->stock_quantity;

        if (! $product->is_available || $variantStock < 1) {
            return [
                'success' => false,
                'message' => __('المقاس أو اللون المختار غير متوفر حالياً بالمخزون.'),
            ];
        }

        $unitPrice = (float) $variant->effective_price;
        if ($unitPrice <= 0) {
            return [
                'success' => false,
                'message' => __('سعر هذا الصنف يحدد عند التواصل. يرجى الاستفسار قبل الطلب.'),
            ];
        }

        $colorName = $variant->color?->name;
        $sizeName = $variant->size?->name;
        $labelParts = array_filter([$colorName, $sizeName]);
        $variantLabel = $labelParts !== [] ? implode(' / ', $labelParts) : ($variant->sku ?: 'الأساسي');

        $noteSuffix = ! empty($notes) ? '_'.md5(trim($notes)) : '';
        $key = 'product_'.$product->id.'_v'.$variant->id.$noteSuffix;

        $cart = $this->getItems();
        $currentQty = isset($cart[$key]) ? (int) $cart[$key]['quantity'] : 0;
        $newQty = $currentQty + $quantity;

        if ($variantStock <= 5 && $newQty > 1) {
            return [
                'success' => false,
                'message' => __('عذراً، هذا المقاس/اللون ذو كمية محدودة بالمخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.'),
            ];
        }

        if ($newQty > $variantStock) {
            return [
                'success' => false,
                'message' => __('الكمية المتاحة من هذا المقاس هي :count فقط.', ['count' => $variantStock]),
            ];
        }

        $cart[$key] = [
            'type' => 'product',
            'id' => $product->id,
            'variant_id' => $variant->id,
            'color_name' => $colorName,
            'size_name' => $sizeName,
            'variant_sku' => $variant->sku,
            'variant_hex' => $variant->color?->hex,
            'name' => $product->name,
            'price' => $unitPrice,
            'original_price' => (float) $product->price,
            'image' => $product->image_url,
            'quantity' => $newQty,
            'portion_type' => 'piece',
            'portion_label' => $variantLabel,
            'notes' => $notes ? trim($notes) : null,
            'available_stock' => $variantStock,
            'is_limited_stock' => $variantStock <= 5,
            'total' => $unitPrice * $newQty,
        ];

        Session::put($this->sessionKey, $cart);

        return [
            'success' => true,
            'message' => __('تمت إضافة :name (:variant) إلى السلة بنجاح.', ['name' => $product->name, 'variant' => $variantLabel]),
            'cart_count' => $this->getCount(),
            'item' => $cart[$key],
        ];
    }

    /**
     * Add all available pieces of a Lookbook with selected or default in-stock variants.
     *
     * @param  array<int, int|null>  $variantSelections
     */
    public function addLookbook(int $lookbookId, array $variantSelections = []): array
    {
        $lookbook = Lookbook::with([
            'items' => static fn ($q) => $q->orderBy('sort_order')->with([
                'product' => static fn ($pq) => $pq->active()->with(['deals', 'variants' => static fn ($vq) => $vq->active()]),
            ]),
        ])->active()->find($lookbookId);

        if (! $lookbook || $lookbook->items->isEmpty()) {
            return [
                'success' => false,
                'message' => __('الإطلالة المطلوبة غير متوفرة حالياً.'),
            ];
        }

        $addedCount = 0;
        $skippedNames = [];

        foreach ($lookbook->items as $lookItem) {
            $product = $lookItem->product;
            if (! $product) {
                continue;
            }

            $requestedVariantId = isset($variantSelections[$product->id]) ? (int) $variantSelections[$product->id] : null;
            if (! $requestedVariantId && $product->variants->isNotEmpty()) {
                $firstInStock = $product->variants->first(static fn ($v): bool => (int) $v->stock_quantity > 0);
                $requestedVariantId = $firstInStock?->id;
            }

            $res = $this->addProduct($product->id, 1, null, $requestedVariantId ?: null);
            if ($res['success']) {
                $addedCount++;
            } else {
                $skippedNames[] = $product->name;
            }
        }

        if ($addedCount === 0) {
            return [
                'success' => false,
                'message' => __('عذراً، قطع هذه الإطلالة غير متوفرة بالمخزون حالياً.'),
            ];
        }

        return [
            'success' => true,
            'message' => $skippedNames === []
                ? __('تمت إضافة الإطلالة بالكامل (:count قطع) إلى السلة بنجاح.', ['count' => $addedCount])
                : __('تمت إضافة :count قطع إلى السلة وتخطي القطع غير المتوفرة.', ['count' => $addedCount]),
            'added_count' => $addedCount,
            'cart_count' => $this->getCount(),
        ];
    }

    /**
     * Add bundle offer to cart
     */
    public function addBundle(int $bundleId): array
    {
        $bundle = Bundle::with('products')->active()->find($bundleId);

        if (! $bundle || ! $bundle->is_valid) {
            return [
                'success' => false,
                'message' => __('هذا العرض المجمع غير متاح حالياً.'),
            ];
        }

        // Verify all products in bundle are in stock
        foreach ($bundle->products as $product) {
            if ($product->available_stock < 1) {
                return [
                    'success' => false,
                    'message' => __('عذراً، أحد منتجات هذا العرض (:name) غير متوفر حالياً.', ['name' => $product->name]),
                ];
            }
        }

        $cart = $this->getItems();
        $key = 'bundle_'.$bundle->id;
        $currentQty = isset($cart[$key]) ? (int) $cart[$key]['quantity'] : 0;
        $newQty = $currentQty + 1;

        $cart[$key] = [
            'type' => 'bundle',
            'id' => $bundle->id,
            'name' => $bundle->name,
            'price' => (float) $bundle->bundle_price,
            'original_price' => (float) $bundle->original_total,
            'image' => $bundle->image_url ?? $bundle->products->first()?->image_url,
            'quantity' => $newQty,
            'total' => (float) $bundle->bundle_price * $newQty,
            'products' => $bundle->products->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'image' => $p->image_url,
                'quantity' => (int) ($p->pivot->quantity ?? 1),
            ])->toArray(),
        ];

        Session::put($this->sessionKey, $cart);

        return [
            'success' => true,
            'message' => __('تمت إضافة العرض المجمع إلى السلة بنجاح.'),
            'cart_count' => $this->getCount(),
            'item' => $cart[$key],
        ];
    }

    /**
     * Update item quantity
     */
    public function updateQuantity(string $itemKey, int $quantity): array
    {
        $cart = $this->getItems();

        if (! isset($cart[$itemKey])) {
            return [
                'success' => false,
                'message' => __('العنصر غير موجود في السلة.'),
            ];
        }

        if ($quantity <= 0) {
            return $this->removeItem($itemKey);
        }

        // Check stock if product (or variant)
        if (($cart[$itemKey]['type'] ?? 'product') === 'product') {
            $variantId = isset($cart[$itemKey]['variant_id']) ? (int) $cart[$itemKey]['variant_id'] : null;

            if ($variantId) {
                $variant = ProductVariant::active()->find($variantId);
                if (! $variant) {
                    return [
                        'success' => false,
                        'message' => __('المقاس أو اللون المختار لم يعد متاحاً.'),
                    ];
                }

                $variantStock = (int) $variant->stock_quantity;
                if ($variantStock <= 5 && $quantity > 1) {
                    return [
                        'success' => false,
                        'message' => __('عذراً، هذا المقاس/اللون ذو كمية محدودة بالمخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.'),
                    ];
                }

                if ($quantity > $variantStock) {
                    return [
                        'success' => false,
                        'message' => __('الكمية المتاحة من هذا المقاس هي :count فقط', ['count' => $variantStock]),
                    ];
                }
            } else {
                $product = Product::find($cart[$itemKey]['id']);
                if ($product) {
                    if ($product->available_stock <= 5 && $quantity > 1) {
                        return [
                            'success' => false,
                            'message' => __('عذراً، هذا المنتج ذو كمية محدودة في المخزون (5 قطع أو أقل)، الحد الأقصى المسموح به هو قطعة واحدة فقط.'),
                        ];
                    }

                    if ($quantity > $product->available_stock) {
                        return [
                            'success' => false,
                            'message' => __('الكمية المتاحة في المخزون هي :count فقط', ['count' => $product->available_stock]),
                        ];
                    }
                }
            }
        }

        $cart[$itemKey]['quantity'] = $quantity;
        $cart[$itemKey]['total'] = (float) $cart[$itemKey]['price'] * $quantity;

        Session::put($this->sessionKey, $cart);

        return [
            'success' => true,
            'message' => __('تم تحديث كمية السلة بنجاح.'),
            'totals' => $this->getTotals(),
        ];
    }

    /**
     * Get detailed items with live stock and limited stock checks
     */
    public function getDetailedItems(): array
    {
        $items = $this->getItems();
        if ($items === []) {
            return [];
        }

        $productOnlyIds = collect($items)
            ->where('type', 'product')
            ->filter(static fn (array $row): bool => empty($row['variant_id']))
            ->pluck('id')
            ->filter()
            ->unique();

        $variantRows = collect($items)->where('type', 'product')->filter(static fn (array $row): bool => ! empty($row['variant_id']));
        $variantIds = $variantRows->pluck('variant_id')->filter()->unique();
        $needsVariantRelations = $variantRows->contains(static fn (array $row): bool => ! array_key_exists('color_name', $row) && ! array_key_exists('size_name', $row));

        $products = $productOnlyIds->isNotEmpty()
            ? Product::select(['id', 'stock_quantity', 'quantity', 'is_available'])->whereIn('id', $productOnlyIds)->get()->keyBy('id')
            : collect();

        $variants = collect();
        if ($variantIds->isNotEmpty()) {
            $variantQuery = ProductVariant::select(['id', 'product_id', 'color_id', 'size_id', 'sku', 'stock_quantity', 'is_active'])
                ->whereIn('id', $variantIds);
            if ($needsVariantRelations) {
                $variantQuery->with(['color:id,name,hex', 'size:id,name']);
            }
            $variants = $variantQuery->get()->keyBy('id');
        }

        $formattedItems = [];
        $cartModified = false;

        foreach ($items as $key => $item) {
            $priceUsd = (float) $item['price'];
            $stock = 999;
            $isProduct = ($item['type'] ?? 'product') === 'product';
            $variantId = isset($item['variant_id']) && $item['variant_id'] ? (int) $item['variant_id'] : null;
            $variant = $variantId ? $variants->get($variantId) : null;

            if ($isProduct) {
                if ($variantId !== null) {
                    $stock = ($variant && $variant->is_active) ? (int) $variant->stock_quantity : 0;
                } else {
                    $prod = $products->get($item['id']);
                    $stock = $prod ? (int) $prod->available_stock : (int) ($item['available_stock'] ?? 999);
                }
            }

            $isLimitedStock = $isProduct && ($stock <= 5);

            // Safeguard: If product has limited stock and session quantity is > 1, enforce 1
            $quantity = (int) $item['quantity'];
            if ($isLimitedStock && $quantity > 1) {
                $quantity = 1;
                $items[$key]['quantity'] = 1;
                $items[$key]['total'] = $priceUsd;
                $cartModified = true;
            }

            $totalUsd = $priceUsd * $quantity;

            $formattedItems[] = [
                'key' => $key,
                'id' => $item['id'],
                'variant_id' => $variantId,
                'color_name' => $item['color_name'] ?? ($variant && $variant->relationLoaded('color') ? $variant->color?->name : null),
                'size_name' => $item['size_name'] ?? ($variant && $variant->relationLoaded('size') ? $variant->size?->name : null),
                'variant_sku' => $item['variant_sku'] ?? $variant?->sku,
                'variant_hex' => $item['variant_hex'] ?? ($variant && $variant->relationLoaded('color') ? $variant->color?->hex : null),
                'type' => $item['type'] ?? 'product',
                'name' => $item['name'] ?? '',
                'image' => $item['image'] ?? null,
                'quantity' => $quantity,
                'portion_type' => $item['portion_type'] ?? 'piece',
                'portion_label' => $item['portion_label'] ?? null,
                'notes' => $item['notes'] ?? null,
                'available_stock' => $stock,
                'is_limited_stock' => $isLimitedStock,
                'price_usd' => $priceUsd,
                'formatted_price_usd' => format_currency($priceUsd),
                'total_usd' => $totalUsd,
                'formatted_total_usd' => format_currency($totalUsd),
            ];
        }

        if ($cartModified) {
            Session::put($this->sessionKey, $items);
        }

        return $formattedItems;
    }

    /**
     * Remove item from cart
     */
    public function removeItem(string $itemKey): array
    {
        $cart = $this->getItems();

        if (isset($cart[$itemKey])) {
            unset($cart[$itemKey]);
            Session::put($this->sessionKey, $cart);
        }

        return [
            'success' => true,
            'message' => __('تم حذف العنصر من السلة.'),
            'cart_count' => $this->getCount(),
            'totals' => $this->getTotals(),
        ];
    }

    /**
     * Clear all cart contents
     */
    public function clear(): void
    {
        Session::forget($this->sessionKey);
        Session::forget($this->couponSessionKey);
    }

    /**
     * Get total quantity of items in cart
     */
    public function getCount(): int
    {
        $count = 0;
        foreach ($this->getItems() as $item) {
            $count += (int) ($item['quantity'] ?? 0);
        }

        return $count;
    }

    /**
     * Get configured shipping rates per Egyptian governorate.
     *
     * @return array<string, float>
     */
    public function getGovernorateRates(): array
    {
        $raw = settings('governorate_shipping_rates');
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            $raw = is_array($decoded) ? $decoded : [];
        }

        $defaults = [
            'القاهرة' => 60.0,
            'الجيزة' => 60.0,
            'الإسكندرية' => 75.0,
            'القليوبية' => 65.0,
            'الدقهلية' => 75.0,
            'الشرقية' => 75.0,
            'الغربية' => 75.0,
            'المنوفية' => 75.0,
            'البحيرة' => 80.0,
            'كفر الشيخ' => 80.0,
            'دمياط' => 80.0,
            'بورسعيد' => 80.0,
            'الإسماعيلية' => 80.0,
            'السويس' => 80.0,
            'الفيوم' => 85.0,
            'بني سويف' => 85.0,
            'المنيا' => 90.0,
            'أسيوط' => 95.0,
            'سوهاج' => 95.0,
            'قنا' => 100.0,
            'الأقصر' => 105.0,
            'أسوان' => 110.0,
            'البحر الأحمر' => 110.0,
            'مطروح' => 110.0,
            'شمال سيناء' => 120.0,
            'جنوب سيناء' => 120.0,
            'الوادي الجديد' => 120.0,
        ];

        if (! is_array($raw) || empty($raw)) {
            return $defaults;
        }

        $rates = [];
        foreach ($defaults as $gov => $defaultFee) {
            $rates[$gov] = isset($raw[$gov]) && is_numeric($raw[$gov]) ? max(0.0, (float) $raw[$gov]) : $defaultFee;
        }

        return $rates;
    }

    /**
     * Calculate delivery fee based on delivery type, subtotal, and governorate
     */
    public function getDeliveryFee(?string $deliveryType = 'delivery', float $subtotal = 0.0, ?string $governorate = null): float
    {
        if ($deliveryType === 'pickup') {
            return 0.0;
        }

        $freeThreshold = (float) settings('free_delivery_threshold', 0.0);
        if ($freeThreshold > 0 && $subtotal >= $freeThreshold) {
            return 0.0;
        }

        if ($governorate !== null && $governorate !== '') {
            $rates = $this->getGovernorateRates();
            if (array_key_exists($governorate, $rates)) {
                return $rates[$governorate];
            }
        }

        return (float) settings('delivery_fee', 60.0);
    }

    protected string $couponSessionKey = 'horus_coupon';

    /**
     * Apply a coupon to cart session
     */
    public function applyCoupon(string $code, float $discount): void
    {
        Session::put($this->couponSessionKey, [
            'code' => trim(strtoupper($code)),
            'discount' => $discount,
        ]);
    }

    /**
     * Get applied coupon data
     */
    public function getAppliedCoupon(): ?array
    {
        return Session::get($this->couponSessionKey, null);
    }

    /**
     * Ensure a requested product is present in cart before validating a product-specific coupon.
     */
    public function ensureProductInCartForCoupon(int $productId): void
    {
        foreach ($this->getItems() as $item) {
            if (($item['type'] ?? 'product') === 'product' && (int) ($item['id'] ?? 0) === $productId) {
                return;
            }
        }

        if (Product::active()->whereKey($productId)->exists()) {
            $this->addProduct($productId, 1);
        }
    }

    /**
     * Remove applied coupon from session
     */
    public function removeCoupon(): void
    {
        Session::forget($this->couponSessionKey);
    }

    /**
     * Calculate financial totals: subtotal, discount, tax, delivery fee, grand total
     */
    public function getTotals(?string $deliveryType = 'delivery', ?string $governorate = null): array
    {
        $subtotal = 0.0;
        foreach ($this->getItems() as $item) {
            $subtotal += (float) ($item['total'] ?? 0);
        }

        $couponData = $this->getAppliedCoupon();
        $discountAmount = 0.0;
        $couponCode = null;

        if ($couponData) {
            $couponCode = $couponData['code'] ?? null;
            // Validate coupon dynamically against subtotal and cart items
            $couponService = app(CouponService::class);
            $validation = $couponService->validateCoupon($couponCode, $subtotal, auth()->id(), null, $this->getItems());
            if ($validation['valid']) {
                $discountAmount = (float) $validation['discount'];
            } else {
                $this->removeCoupon();
                $couponCode = null;
            }
        }

        $discountedSubtotal = max(0.0, $subtotal - $discountAmount);
        $taxRate = (float) settings('tax_rate', 0); // Configurable, default 0%
        $taxAmount = $discountedSubtotal * ($taxRate / 100);
        $deliveryFee = $this->getDeliveryFee($deliveryType, $discountedSubtotal, $governorate);
        $freeThreshold = (float) settings('free_delivery_threshold', 0.0);
        $grandTotal = $discountedSubtotal + $taxAmount + $deliveryFee;
        $isFreeDelivery = ($deliveryType === 'pickup') || ($freeThreshold > 0 && $discountedSubtotal >= $freeThreshold);

        return [
            'subtotal' => $subtotal,
            'discount_amount' => $discountAmount,
            'coupon_code' => $couponCode,
            'has_coupon' => ! empty($couponCode),
            'discounted_subtotal' => $discountedSubtotal,
            'tax_rate' => $taxRate,
            'tax_amount' => $taxAmount,
            'delivery_fee' => $deliveryFee,
            'free_delivery_threshold' => $freeThreshold,
            'is_free_delivery' => $isFreeDelivery,
            'delivery_type' => $deliveryType,
            'governorate' => $governorate,
            'grand_total' => $grandTotal,
            'formatted_subtotal' => format_currency($subtotal),
            'formatted_discount' => format_currency($discountAmount),
            'formatted_tax' => format_currency($taxAmount),
            'formatted_delivery_fee' => $isFreeDelivery
                ? __('مجاناً')
                : ($deliveryFee > 0 ? format_currency($deliveryFee) : __('تحدد مع الفرع')),
            'formatted_total' => format_currency($grandTotal),
        ];
    }
}
