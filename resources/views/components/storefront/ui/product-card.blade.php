@props(['product'])

@php
    $finalPrice = (float) ($product->final_price ?? $product->discount_price ?? $product->price);
    $isQuoteOnly = $finalPrice <= 0;
    $hasDiscount = (bool) ($product->has_discount ?? false);
    $discountPercent = (int) ($product->discount_percentage ?? 0);
    $availableStock = (int) ($product->available_stock ?? 0);
    $isInStock = (bool) $product->is_available && $availableStock > 0;
    $isFeatured = array_key_exists('featured', $product->getAttributes()) && (bool) $product->featured;
    $defaultImage = $product->image_url ?? asset('assets/site/img/horus-product-placeholder.svg');
    $detailUrl = route('product.show', $product->slug ?: $product->id);
    $brandName = $product->relationLoaded('brand') ? $product->brand?->name : null;
    $categoryName = $product->relationLoaded('category') ? $product->category?->name : null;
    $activeVariants = $product->relationLoaded('variants') ? $product->variants->where('is_active', true) : collect();
    $defaultVariant = $activeVariants->first(static fn ($v) => (int) ($v->stock_quantity ?? 0) > 0) ?? $activeVariants->first();
    $quickVariantsPayload = $activeVariants->map(static fn ($v) => [
        'id' => (int) $v->id,
        'color_id' => $v->color_id !== null ? (int) $v->color_id : null,
        'stock_quantity' => (int) ($v->stock_quantity ?? 0),
    ])->values()->all();
    $hasVariants = $activeVariants->isNotEmpty();
    $showDetailCta = ! $isInStock || $isQuoteOnly;
@endphp

<article data-fashion-card
         data-tilt-3d
         data-tilt-max="6"
         class="card-3d card-3d-glare group bg-white border border-surface-border hover:border-primary-300 rounded-2xl shadow-sm hover:shadow-xl transition-colors transition-shadow duration-300 flex flex-col h-full"
         dir="rtl"
         x-data="productCard({ defaultImage: @js($defaultImage), addUrl: @js(route('AddToCart', $product->id)), defaultVariantId: @js($defaultVariant?->id), variants: @js($quickVariantsPayload) })">

    {{-- Editorial Portrait Media Frame (inner overflow-hidden preserves 3D depth on floating controls) --}}
    <div class="relative aspect-[3/4] bg-canvas-subtle">
        <div class="absolute inset-0 rounded-t-2xl overflow-hidden">
            <a href="{{ $detailUrl }}" class="block w-full h-full">
                <img :src="activeImage"
                     src="{{ $defaultImage }}"
                     alt="{{ $product->name }}"
                     loading="lazy"
                     class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300">
            </a>
        </div>

        {{-- Quick View Trigger (pops forward on 3D tilt) --}}
        <button type="button"
                data-depth-z="22"
                @click.prevent="$dispatch('open-quick-view', { id: {{ $product->id }} })"
                class="absolute top-3 end-3 z-10 w-11 h-11 rounded-full bg-white/95 hover:bg-charcoal-heading text-charcoal-heading hover:text-white border border-surface-border flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                title="معاينة سريعة"
                aria-label="معاينة سريعة {{ $product->name }}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
        </button>

        {{-- Wishlist Toggle Trigger --}}
        <button type="button"
                data-depth-z="22"
                onclick="if (window.toggleWishlist) { window.toggleWishlist(event, {{ $product->id }}, this); }"
                class="absolute top-16 end-3 z-10 w-11 h-11 rounded-full bg-white/95 hover:bg-primary-600 text-charcoal-heading hover:text-white border border-surface-border flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                title="إضافة للمفضلة"
                aria-label="إضافة {{ $product->name }} للمفضلة">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
        </button>

        {{-- Floating 3D Studio Direct Link --}}
        <a href="{{ $detailUrl }}#stage-3d"
           data-depth-z="26"
           class="absolute bottom-3 start-3 z-10 px-3 py-1.5 min-h-[36px] rounded-full bg-[#262220]/90 hover:bg-primary-600 border border-[#D9B98C]/45 text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-md transition-colors">
            <svg class="w-3.5 h-3.5 text-[#D9B98C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
            </svg>
            <span>معاينة 3D</span>
        </a>

        {{-- Top Badges --}}
        <div data-depth-z="24" class="absolute top-3 start-3 z-10 flex flex-col items-start gap-1.5 pointer-events-none">
            @if($hasDiscount && $discountPercent > 0)
                <span class="px-2.5 py-1 rounded-full bg-primary-600 text-white text-[11px] font-bold tabular-nums shadow-sm">
                    خصم {{ $discountPercent }}%
                </span>
            @elseif($isFeatured)
                <span class="px-2.5 py-1 rounded-full bg-charcoal-heading text-white text-[11px] font-bold shadow-sm">
                    مختارات سَديم
                </span>
            @endif

            @if(! $isInStock && ! $isQuoteOnly)
                <span class="px-2.5 py-1 rounded-full bg-canvas-base/95 text-charcoal-muted border border-surface-border text-[10px] font-bold">
                    نفدت الكمية
                </span>
            @endif
        </div>
    </div>

    {{-- Product Details --}}
    <div class="p-3 sm:p-4 flex flex-col flex-1 gap-1.5">
        <div class="flex items-center justify-between gap-2 text-[11px] text-charcoal-muted min-h-[16px]">
            <span class="truncate font-bold text-primary-700">{{ $brandName ?? $categoryName ?? 'سَديم للأزياء' }}</span>
            @if($brandName && $categoryName)
                <span class="truncate text-charcoal-light">{{ $categoryName }}</span>
            @endif
        </div>

        <h3 class="text-xs sm:text-sm font-bold text-charcoal-heading hover:text-primary-700 line-clamp-2 leading-snug">
            <a href="{{ $detailUrl }}">{{ $product->name }}</a>
        </h3>

        {{-- Interactive Color Swatches --}}
        <x-storefront.color-swatches :product="$product" />

        {{-- Price & CTA Footer (stacks cleanly on narrow phones 320-375px) --}}
        <div class="mt-auto pt-2.5 border-t border-surface-border/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div class="min-w-0">
                @if($isQuoteOnly)
                    <span class="text-xs font-bold text-secondary-700">تواصل للسعر</span>
                @else
                    <div class="flex flex-wrap items-baseline gap-1.5">
                        <span class="text-sm sm:text-base font-bold text-charcoal-heading tabular-nums">
                            {{ number_format($finalPrice, 0) }} <span class="text-[11px] font-medium">ج.م</span>
                        </span>
                        @if($hasDiscount)
                            <span class="text-[11px] text-charcoal-light line-through tabular-nums">
                                {{ number_format((float) $product->price, 0) }}
                            </span>
                        @endif
                    </div>
                @endif
            </div>

            @if($showDetailCta)
                <a href="{{ $detailUrl }}"
                   class="w-full sm:w-auto px-3.5 py-2 min-h-[40px] inline-flex items-center justify-center rounded-xl border border-surface-border bg-canvas-base hover:bg-charcoal-heading hover:text-white hover:border-charcoal-heading text-charcoal-heading text-[11px] font-bold transition-colors shrink-0">
                    التفاصيل
                </a>
            @elseif($hasVariants)
                <button type="button"
                        @click.prevent="$dispatch('open-quick-view', { id: {{ $product->id }}, colorId: selectedColorId })"
                        class="w-full sm:w-auto px-3.5 py-2 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span>أضف إلى السلة</span>
                </button>
            @else
                <button type="button"
                        @click.prevent="quickAddToCart()"
                        :disabled="adding"
                        class="w-full sm:w-auto px-3.5 py-2 min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-[11px] font-bold transition-colors shrink-0 cursor-pointer disabled:opacity-60">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                    </svg>
                    <span x-text="adding ? 'جاري الإضافة...' : 'أضف إلى السلة'">أضف إلى السلة</span>
                </button>
            @endif
        </div>
    </div>
</article>
