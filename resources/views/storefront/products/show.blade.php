@extends('layouts.storefront')

@section('title', $product->name . ' | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', Str::limit(strip_tags((string) $product->description), 160))

@php
    $finalPrice = (float) ($product->final_price ?? $product->discount_price ?? $product->price);
    $isQuoteOnly = $finalPrice <= 0;
    $hasDiscount = (bool) ($product->has_discount ?? false);
    $discountPercent = (int) ($product->discount_percentage ?? 0);
    $availableStock = (int) ($product->available_stock ?? 0);
    $isInStock = (bool) $product->is_available && $availableStock > 0;
    $defaultImage = $product->image_url ?? asset('assets/fashion/hero-editorial.png');
    $storeWhatsApp = preg_replace('/[^0-9]/', '', (string) settings('store_whatsapp', '201002527072'));

    $variantsPayload = $product->variants
        ->where('is_active', true)
        ->values()
        ->map(static function ($variant) use ($finalPrice): array {
            $override = $variant->price !== null && (float) $variant->price > 0
                ? (float) $variant->price
                : $finalPrice;

            return [
                'id' => $variant->id,
                'color_id' => $variant->color_id,
                'color_name' => $variant->color?->name,
                'color_hex' => $variant->color?->hex,
                'size_id' => $variant->size_id,
                'size_name' => $variant->size?->name,
                'sku' => $variant->sku,
                'price' => $override,
                'stock_quantity' => (int) $variant->stock_quantity,
            ];
        })
        ->all();

    $defaultVariantForColor = collect($variantsPayload)->first(static fn (array $v): bool => ($v['stock_quantity'] ?? 0) > 0) ?? ($variantsPayload[0] ?? null);
    $initialColorHex = $defaultVariantForColor['color_hex'] ?? '#5E6B3A';

    $imagesPayload = $product->images
        ->values()
        ->map(static fn ($img): array => [
            'id' => $img->id,
            'color_id' => $img->color_id,
            'url' => $img->image_url,
        ])
        ->all();

    $reviewsCount = $product->reviews->count();
    $avgRating = $reviewsCount > 0 ? round((float) $product->reviews->avg('rating'), 1) : 0.0;

    $fitFeedbackOptions = \App\Enums\Product\FitFeedback::options();
    $fitReviews = $product->reviews->filter(static fn ($r): bool => ! empty($r->fit_feedback));
    $fitTotal = $fitReviews->count();
    $fitCounts = [
        'runs_small' => $fitReviews->where('fit_feedback', 'runs_small')->count(),
        'true_to_size' => $fitReviews->where('fit_feedback', 'true_to_size')->count(),
        'runs_large' => $fitReviews->where('fit_feedback', 'runs_large')->count(),
    ];

    $productSchema = [
        '@context' => 'https://schema.org/',
        '@type' => 'Product',
        'name' => $product->name,
        'image' => $defaultImage,
        'description' => strip_tags((string) ($product->description ?? '')),
        'brand' => ['@type' => 'Brand', 'name' => $product->brand?->name ?? settings('site_name', 'سَديم للأزياء')],
    ];
    if (! $isQuoteOnly) {
        $productSchema['offers'] = [
            '@type' => 'Offer',
            'priceCurrency' => 'EGP',
            'price' => number_format($finalPrice, 2, '.', ''),
            'availability' => $isInStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            'itemCondition' => 'https://schema.org/NewCondition',
        ];
    }
@endphp

@push('styles')
<script type="application/ld+json">
{!! json_encode($productSchema, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
<div class="bg-canvas-base min-h-screen py-6 sm:py-8"
     dir="rtl"
     x-data="productDetail({
         productId: {{ $product->id }},
         basePrice: {{ $finalPrice }},
         comparePrice: {{ (float) $product->price }},
         defaultImage: @js($defaultImage),
         addUrl: @js(route('AddToCart', $product->id)),
         checkoutUrl: @js(route('checkout.index')),
         variants: @js($variantsPayload),
         images: @js($imagesPayload),
         fallbackStock: {{ $isInStock ? $availableStock : 0 }},
     })"
     x-init="
         $watch('activeImage', (url) => window.dispatchEvent(new CustomEvent('sadeem:product-image-change', { detail: { url } })));
         $watch('selectedColorId', (cid) => {
             const found = colors().find((c) => c.id === cid);
             if (found) {
                 window.dispatchEvent(new CustomEvent('sadeem:product-color-change', { detail: { hex: found.hex, name: found.name } }));
             }
         });
     ">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">

        {{-- Breadcrumbs --}}
        <nav class="flex items-center flex-wrap gap-2 text-xs text-charcoal-muted" aria-label="Breadcrumb">
            <a href="{{ route('site.home') }}" class="hover:text-primary-700 transition-colors">الرئيسية</a>
            <span>/</span>
            <a href="{{ route('shop') }}" class="hover:text-primary-700 transition-colors">المتجر</a>
            @if($product->section)
                <span>/</span>
                <a href="{{ route('shop', ['section_id' => $product->section->id]) }}" class="hover:text-primary-700 transition-colors">{{ $product->section->name }}</a>
            @endif
            @if($product->category)
                <span>/</span>
                <a href="{{ route('category.product', $product->category->id) }}" class="hover:text-primary-700 transition-colors">{{ $product->category->name }}</a>
            @endif
            <span>/</span>
            <span class="text-charcoal-heading font-bold truncate max-w-xs">{{ $product->name }}</span>
        </nav>

        {{-- Main Product Editorial Stage --}}
        <div class="bg-white border border-surface-border rounded-2xl p-5 sm:p-8 shadow-sm">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {{-- Gallery & Interactive 3D Studio Column --}}
                <div id="stage-3d"
                     class="lg:col-span-6 space-y-4 scene-3d"
                     data-product-3d-viewer
                     data-initial-image="{{ $defaultImage }}"
                     data-initial-color="{{ $initialColorHex }}"
                     data-product-title="{{ $product->name }}"
                     data-product-brand="{{ $product->brand?->name ?? settings('site_name', 'سَديم للأزياء') }}"
                     data-product-price="{{ $isQuoteOnly ? 'تواصل للسعر' : number_format($finalPrice, 0) . ' ج.م' }}">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-bold text-charcoal-muted">استوديو عرض القطعة</span>
                        <div class="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-canvas-subtle border border-surface-border">
                            <button type="button"
                                    data-product-3d-mode="2d"
                                    data-active="1"
                                    aria-pressed="true"
                                    class="product-3d-mode-btn px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                                صور الاستوديو
                            </button>
                            <button type="button"
                                    data-product-3d-mode="slab"
                                    data-product-3d-toggle
                                    data-active="0"
                                    aria-pressed="false"
                                    class="product-3d-mode-btn px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-charcoal-heading inline-flex items-center gap-1.5 transition-colors cursor-pointer">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                                </svg>
                                <span data-product-3d-label>عرض 3D 360°</span>
                            </button>
                            <button type="button"
                                    data-product-3d-mode="mannequin"
                                    data-active="0"
                                    aria-pressed="false"
                                    class="product-3d-mode-btn px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                                مجسم الجاكيت 3D
                            </button>
                        </div>
                    </div>

                    {{-- 2D Photo Stage with Subtle 3D Pointer Tilt --}}
                    <div data-product-2d-stage
                         data-tilt-3d
                         data-tilt-max="5"
                         class="card-3d card-3d-glare relative aspect-[3/4] rounded-2xl bg-canvas-subtle border border-surface-border">
                        <div class="w-full h-full rounded-2xl overflow-hidden">
                            <img :src="activeImage"
                                 src="{{ $defaultImage }}"
                                 alt="{{ $product->name }}"
                                 class="w-full h-full object-cover">
                        </div>

                        @if($hasDiscount && $discountPercent > 0)
                            <span data-depth-z="24"
                                  class="layer-z-2 absolute top-4 start-4 px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold tabular-nums shadow-sm pointer-events-none">
                                خصم {{ $discountPercent }}%
                            </span>
                        @endif
                    </div>

                    {{-- Interactive Three.js 360 Product Studio Stage --}}
                    <div data-product-3d-stage
                         class="hidden relative aspect-[3/4] rounded-2xl border border-[#D9B98C]/40 bg-[#1C1816] shadow-xl overflow-hidden">
                        <div class="absolute top-2.5 inset-x-2.5 sm:top-3 sm:inset-x-3 z-10 flex items-center justify-between gap-1.5 sm:gap-2 pointer-events-none">
                            <div class="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-[#262220]/90 border border-[#D9B98C]/35 text-[10px] sm:text-[11px] font-bold text-[#D9B98C] truncate">
                                اسحب 360° · قرّب بإصبعين
                            </div>
                            <div class="flex items-center gap-1 pointer-events-auto shrink-0">
                                @foreach([
                                    ['id' => 'linen', 'label' => 'كتان'],
                                    ['id' => 'silk', 'label' => 'حرير'],
                                    ['id' => 'velvet', 'label' => 'مخمل'],
                                ] as $fIdx => $fab)
                                    <button type="button"
                                            data-product-3d-fabric="{{ $fab['id'] }}"
                                            data-active="{{ $fIdx === 0 ? '1' : '0' }}"
                                            aria-pressed="{{ $fIdx === 0 ? 'true' : 'false' }}"
                                            class="fabric-type-btn px-2 sm:px-2.5 py-1 min-h-[30px] sm:min-h-[32px] rounded-lg bg-[#262220]/90 border border-[#D9B98C]/35 text-[10px] font-bold text-white transition-colors cursor-pointer">
                                        {{ $fab['label'] }}
                                    </button>
                                @endforeach
                            </div>
                        </div>
                        <div data-product-3d-canvas class="product-3d-viewport w-full h-full"></div>

                        {{-- Bottom Studio Controls: Zoom, Spin, Atelier Lighting --}}
                        <div class="absolute bottom-2.5 inset-x-2.5 sm:bottom-3 sm:inset-x-3 z-10 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 pointer-events-auto">
                            <div class="flex items-center gap-1.5">
                                <button type="button"
                                        data-product-3d-zoom="in"
                                        aria-label="تكبير العرض 3D"
                                        class="product-3d-ctrl-btn w-9 h-9 rounded-lg bg-[#262220]/90 hover:bg-primary-600 border border-[#D9B98C]/35 text-white text-sm font-black flex items-center justify-center cursor-pointer">
                                    +
                                </button>
                                <button type="button"
                                        data-product-3d-zoom="out"
                                        aria-label="تصغير العرض 3D"
                                        class="product-3d-ctrl-btn w-9 h-9 rounded-lg bg-[#262220]/90 hover:bg-primary-600 border border-[#D9B98C]/35 text-white text-sm font-black flex items-center justify-center cursor-pointer">
                                    -
                                </button>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <button type="button"
                                        data-product-3d-spin
                                        data-active="1"
                                        aria-pressed="true"
                                        class="product-3d-ctrl-btn px-2.5 sm:px-3 h-9 rounded-lg bg-[#262220]/90 border border-[#D9B98C]/35 text-[10px] sm:text-[11px] font-bold text-white cursor-pointer">
                                    دوران تلقائي
                                </button>
                                <button type="button"
                                        data-product-3d-light
                                        data-active="0"
                                        aria-pressed="false"
                                        class="product-3d-ctrl-btn px-2.5 sm:px-3 h-9 rounded-lg bg-[#262220]/90 border border-[#D9B98C]/35 text-[10px] sm:text-[11px] font-bold text-white cursor-pointer">
                                    <span data-product-3d-light-label>إضاءة نهارية</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {{-- Thumbnails --}}
                    <div x-show="galleryImages().length > 1" class="flex items-center gap-2.5 overflow-x-auto pb-1">
                        <template x-for="(img, idx) in galleryImages()" :key="idx">
                            <button type="button"
                                    @click="activeImage = img.url"
                                    class="w-16 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-colors cursor-pointer"
                                    :class="activeImage === img.url ? 'border-primary-600' : 'border-surface-border hover:border-charcoal-muted'">
                                <img :src="img.url" alt="{{ $product->name }}" class="w-full h-full object-cover">
                            </button>
                        </template>
                    </div>
                </div>

                {{-- Product Buy Box & Details Column --}}
                <div class="lg:col-span-6 space-y-6">
                    <div class="space-y-2.5 border-b border-surface-border pb-5">
                        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div class="flex items-center gap-2">
                                @if($product->brand)
                                    <span class="px-2.5 py-1 rounded-lg bg-accent-100 text-charcoal-heading font-bold">{{ $product->brand->name }}</span>
                                @endif
                                @if($product->gender_label)
                                    <span class="px-2.5 py-1 rounded-lg bg-canvas-subtle border border-surface-border text-charcoal-muted font-bold">{{ $product->gender_label }}</span>
                                @endif
                            </div>

                            @if($product->sku)
                                <span dir="ltr" class="font-mono text-[11px] text-charcoal-light tabular-nums">SKU: {{ $product->sku }}</span>
                            @endif
                        </div>

                        <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading leading-snug">
                            {{ $product->name }}
                        </h1>

                        {{-- Rating Summary Link --}}
                        <a href="#reviewsSection" class="inline-flex items-center gap-2 text-xs text-charcoal-muted hover:text-primary-700">
                            <div class="flex text-primary-600">
                                @for($i = 1; $i <= 5; $i++)
                                    <svg class="w-4 h-4 {{ $i <= round($avgRating) ? 'fill-current' : 'text-surface-border fill-current' }}" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                    </svg>
                                @endfor
                            </div>
                            <span class="font-bold text-charcoal-heading tabular-nums">{{ $reviewsCount > 0 ? number_format($avgRating, 1) : 'جديد' }}</span>
                            <span class="tabular-nums">({{ $reviewsCount }} تقييم)</span>
                        </a>
                    </div>

                    {{-- Price --}}
                    <div class="space-y-1">
                        @if($isQuoteOnly)
                            <div class="text-lg font-bold text-secondary-700">السعر حسب الطلب والاستفسار</div>
                        @else
                            <div class="flex flex-wrap items-baseline gap-3">
                                <span class="text-2xl sm:text-3xl font-bold text-charcoal-heading tabular-nums"
                                      x-text="Number(effectivePrice()).toLocaleString('en-US') + ' ج.م'">
                                    {{ number_format($finalPrice, 0) }} ج.م
                                </span>
                                @if($hasDiscount)
                                    <span class="text-sm text-charcoal-light line-through tabular-nums">
                                        {{ number_format((float) $product->price, 0) }} ج.م
                                    </span>
                                @endif
                            </div>
                        @endif
                    </div>

                    {{-- Color Swatches --}}
                    <div x-show="colors().length > 0" class="space-y-2.5">
                        <div class="text-xs font-bold text-charcoal-heading">
                            اللون المختار: <span class="text-primary-700" x-text="selectedColorName()"></span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <template x-for="color in colors()" :key="color.id">
                                <button type="button"
                                        @click="selectColor(color.id)"
                                        class="w-10 h-10 rounded-full inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                                        :class="selectedColorId === color.id ? 'ring-2 ring-primary-600 ring-offset-2' : ''"
                                        :title="color.name"
                                        :aria-label="'اختيار لون ' + color.name">
                                    <span class="w-7 h-7 rounded-full border border-black/15" :style="'background-color:' + color.hex"></span>
                                </button>
                            </template>
                        </div>
                    </div>

                    {{-- Size Picker + Size Guide Trigger --}}
                    <x-storefront.size-picker :sizeGuide="$product->category?->sizeGuide" />

                    {{-- Stock Status --}}
                    <div class="flex items-center gap-2 text-xs font-bold">
                        <template x-if="maxStock() > 5">
                            <span class="px-3 py-1 rounded-full bg-secondary-50 border border-secondary-200 text-secondary-700 tabular-nums"
                                  x-text="'متوفر في المخزون (' + maxStock() + ' قطعة)'"></span>
                        </template>
                        <template x-if="maxStock() > 0 && maxStock() <= 5">
                            <span class="px-3 py-1 rounded-full bg-accent-100 border border-accent-300 text-charcoal-heading tabular-nums"
                                  x-text="'باقي ' + maxStock() + ' قطع فقط'"></span>
                        </template>
                        <template x-if="maxStock() < 1 && ! {{ $isQuoteOnly ? 'true' : 'false' }}">
                            <span class="px-3 py-1 rounded-full bg-primary-50 border border-primary-200 text-primary-700">
                                نفدت الكمية لهذا الخيار
                            </span>
                        </template>
                    </div>

                    {{-- Actions Row --}}
                    @if($isQuoteOnly)
                        <a href="https://wa.me/{{ $storeWhatsApp }}?text={{ urlencode('مرحباً ' . settings('site_name', 'سَديم للأزياء') . '، أود الاستفسار عن: ' . $product->name) }}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="w-full py-3.5 px-6 rounded-xl bg-secondary-600 hover:bg-secondary-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors">
                            <span>استفسر عبر واتساب</span>
                        </a>
                    @else
                        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                            {{-- Quantity Stepper --}}
                            <div class="inline-flex items-center justify-between border border-surface-border rounded-xl bg-canvas-base h-11 px-1 shrink-0">
                                <button type="button" @click="decrease()" class="w-10 h-10 inline-flex items-center justify-center text-charcoal-heading hover:text-primary-600 font-bold cursor-pointer" aria-label="إنقاص الكمية">-</button>
                                <span class="w-10 text-center text-sm font-bold text-charcoal-heading tabular-nums" x-text="quantity">1</span>
                                <button type="button" @click="increase()" class="w-10 h-10 inline-flex items-center justify-center text-charcoal-heading hover:text-primary-600 font-bold cursor-pointer" aria-label="زيادة الكمية">+</button>
                            </div>

                            <button type="button"
                                    @click="addToCart(false)"
                                    :disabled="adding || maxStock() < 1"
                                    class="flex-1 h-11 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50">
                                <span x-text="adding ? 'جاري الإضافة...' : 'أضف إلى السلة'">أضف إلى السلة</span>
                            </button>

                            <button type="button"
                                    @click="addToCart(true)"
                                    :disabled="adding || maxStock() < 1"
                                    class="h-11 px-5 rounded-xl bg-charcoal-heading hover:bg-primary-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 shrink-0">
                                شراء الآن
                            </button>

                            <button type="button"
                                    onclick="if (window.toggleWishlist) { window.toggleWishlist(event, {{ $product->id }}, this); }"
                                    class="w-11 h-11 rounded-xl border border-surface-border bg-white hover:border-primary-500 hover:text-primary-600 text-charcoal-heading flex items-center justify-center transition-colors cursor-pointer shrink-0"
                                    title="إضافة للمفضلة"
                                    aria-label="إضافة {{ $product->name }} للمفضلة">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                                </svg>
                            </button>
                        </div>

                        {{-- Back-in-Stock Subscription Alert (shown when selected variant or product is out of stock) --}}
                        <div x-show="maxStock() < 1"
                             x-transition
                             x-cloak
                             x-data="{
                                alertEmail: @js(auth()->user()?->email ?? ''),
                                alertPhone: @js(auth()->user()?->phone ?? ''),
                                alertSubmitting: false,
                                alertMessage: '',
                                alertError: '',
                                async submitAlert() {
                                    if (this.alertSubmitting) return;
                                    this.alertSubmitting = true;
                                    this.alertMessage = '';
                                    this.alertError = '';
                                    try {
                                        const variant = activeVariant();
                                        const token = document.querySelector('meta[name=csrf-token]')?.content || '';
                                        const res = await fetch(@js(route('stock-alerts.store')), {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'Accept': 'application/json',
                                                'X-CSRF-TOKEN': token,
                                                'X-Requested-With': 'XMLHttpRequest',
                                            },
                                            body: JSON.stringify({
                                                product_id: {{ $product->id }},
                                                variant_id: variant ? variant.id : null,
                                                email: this.alertEmail,
                                                phone: this.alertPhone,
                                            }),
                                        });
                                        const data = await res.json().catch(() => ({}));
                                        if (res.ok && data.success) {
                                            this.alertMessage = data.message;
                                            window.toastr?.success(data.message);
                                        } else {
                                            const firstErr = data.errors ? Object.values(data.errors).flat()[0] : null;
                                            this.alertError = firstErr || data.message || 'تعذر تسجيل التنبيه، تحقق من البيانات.';
                                            window.toastr?.error(this.alertError);
                                        }
                                    } catch (e) {
                                        this.alertError = 'حدث خطأ في الاتصال، يرجى المحاولة لاحقاً.';
                                        window.toastr?.error(this.alertError);
                                    } finally {
                                        this.alertSubmitting = false;
                                    }
                                }
                             }"
                             class="p-4 sm:p-5 rounded-2xl bg-canvas-base border border-surface-border space-y-3">
                            <div class="space-y-0.5">
                                <h3 class="text-xs sm:text-sm font-bold text-charcoal-heading">نبّهني فور توفر هذا المقاس</h3>
                                <p class="text-[11px] text-charcoal-muted">اترك بريدك الإلكتروني وسنرسل لك إشعاراً فور عودة القطعة للمخزون.</p>
                            </div>

                            <form @submit.prevent="submitAlert()" class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                                <input type="email"
                                       x-model="alertEmail"
                                       required
                                       dir="ltr"
                                       placeholder="name@example.com"
                                       class="sm:col-span-5 h-10 px-3 text-xs bg-white border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
                                <input type="tel"
                                       x-model="alertPhone"
                                       dir="ltr"
                                       placeholder="رقم الهاتف (اختياري)"
                                       class="sm:col-span-4 h-10 px-3 text-xs bg-white border border-surface-border rounded-xl text-charcoal-heading placeholder:text-end focus:outline-none focus:border-primary-600">
                                <button type="submit"
                                        :disabled="alertSubmitting"
                                        class="sm:col-span-3 min-h-[40px] px-4 rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50">
                                    <span x-text="alertSubmitting ? 'جاري التسجيل...' : 'أبلغني'">أبلغني</span>
                                </button>
                            </form>

                            <p x-show="alertMessage" x-text="alertMessage" class="text-xs font-bold text-secondary-700"></p>
                            <p x-show="alertError" x-text="alertError" class="text-xs font-bold text-primary-700"></p>
                        </div>
                    @endif

                    {{-- Active Coupons --}}
                    @if(isset($availableCoupons) && $availableCoupons->isNotEmpty())
                        <div class="p-4 rounded-xl bg-accent-50 border border-accent-200 space-y-2">
                            <div class="text-xs font-bold text-charcoal-heading">عروض وكوبونات متاحة:</div>
                            <div class="flex flex-wrap gap-2">
                                @foreach($availableCoupons as $coupon)
                                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-accent-300 text-xs">
                                        <span dir="ltr" class="font-mono font-bold text-primary-700">{{ $coupon->code }}</span>
                                        <span class="text-charcoal-muted">{{ $coupon->description ?? $coupon->target_label }}</span>
                                    </div>
                                @endforeach
                            </div>
                        </div>
                    @endif

                    {{-- Fashion Details & Specs --}}
                    <div class="pt-4 border-t border-surface-border space-y-3 text-xs text-charcoal">
                        @if($product->description)
                            <p class="leading-relaxed text-sm text-charcoal">{{ $product->description }}</p>
                        @endif

                        <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            @if($product->material)
                                <div class="p-3 rounded-xl bg-canvas-base border border-surface-border">
                                    <dt class="text-[11px] text-charcoal-muted font-bold">الخامة</dt>
                                    <dd class="font-bold text-charcoal-heading mt-0.5">{{ $product->material }}</dd>
                                </div>
                            @endif
                            @if($product->fit_label)
                                <div class="p-3 rounded-xl bg-canvas-base border border-surface-border">
                                    <dt class="text-[11px] text-charcoal-muted font-bold">القصة (Fit)</dt>
                                    <dd class="font-bold text-charcoal-heading mt-0.5">{{ $product->fit_label }}</dd>
                                </div>
                            @endif
                            @if($product->season)
                                <div class="p-3 rounded-xl bg-canvas-base border border-surface-border">
                                    <dt class="text-[11px] text-charcoal-muted font-bold">الموسم</dt>
                                    <dd class="font-bold text-charcoal-heading mt-0.5">{{ $product->season }}</dd>
                                </div>
                            @endif
                            @if($product->care_instructions)
                                <div class="p-3 rounded-xl bg-canvas-base border border-surface-border sm:col-span-2">
                                    <dt class="text-[11px] text-charcoal-muted font-bold">تعليمات الغسيل والعناية</dt>
                                    <dd class="text-charcoal mt-0.5 leading-relaxed">{{ $product->care_instructions }}</dd>
                                </div>
                            @endif
                        </dl>
                    </div>
                </div>
            </div>
        </div>

        {{-- Customer Reviews & Fit Feedback Section --}}
        <section id="reviewsSection"
                 class="bg-white border border-surface-border rounded-2xl p-5 sm:p-8 shadow-sm space-y-6"
                 x-data="{
                     rating: 5,
                     fit_feedback: 'true_to_size',
                     comment: '',
                     submitting: false,
                     submitReview() {
                         if (this.submitting) return;
                         this.submitting = true;
                         fetch(@js(route('reviews.store')), {
                             method: 'POST',
                             headers: {
                                 'Content-Type': 'application/json',
                                 'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]')?.content || '',
                                 'Accept': 'application/json'
                             },
                             body: JSON.stringify({
                                 product_id: {{ $product->id }},
                                 rating: this.rating,
                                 fit_feedback: this.fit_feedback,
                                 comment: this.comment
                             })
                         })
                         .then(async (res) => {
                             const data = await res.json().catch(() => ({}));
                             if (!res.ok || !data.success) {
                                 window.toastr?.error(data.message || 'تعذر إرسال التقييم');
                                 return;
                             }
                             window.toastr?.success(data.message || 'تم إرسال تقييمك بنجاح');
                             this.comment = '';
                             setTimeout(() => window.location.reload(), 900);
                         })
                         .catch(() => {
                             window.toastr?.error('حدث خطأ أثناء إرسال التقييم');
                         })
                         .finally(() => {
                             this.submitting = false;
                         });
                     }
                 }">

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-border pb-4">
                <div>
                    <h2 class="text-xl font-bold text-charcoal-heading">التقييمات وملاءمة المقاس (Fit Reviews)</h2>
                    <p class="text-xs text-charcoal-muted mt-0.5">تجارب العملاء مع الجودة والمقاس الفعلي للقطعة</p>
                </div>

                <div class="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-canvas-base border border-surface-border shrink-0">
                    <span class="text-2xl font-bold text-charcoal-heading tabular-nums">{{ $reviewsCount > 0 ? number_format($avgRating, 1) : '—' }}</span>
                    <div class="text-xs">
                        <div class="text-primary-600 font-bold">{{ $reviewsCount > 0 ? 'من 5' : 'بلا تقييمات' }}</div>
                        <span class="text-[11px] text-charcoal-muted tabular-nums">{{ $reviewsCount }} تقييم</span>
                    </div>
                </div>
            </div>

            {{-- Fit Feedback Distribution Meter --}}
            @if($fitTotal > 0)
                <div class="p-4 rounded-xl bg-canvas-base border border-surface-border space-y-3">
                    <div class="text-xs font-bold text-charcoal-heading">كيف وجد العملاء المقاس؟ ({{ $fitTotal }} تقييم للمقاس)</div>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        @foreach($fitFeedbackOptions as $fitKey => $fitLabel)
                            @php
                                $count = $fitCounts[$fitKey] ?? 0;
                                $pct = (int) round(($count / max(1, $fitTotal)) * 100);
                            @endphp
                            <div class="space-y-1.5">
                                <div class="flex items-center justify-between font-bold text-charcoal">
                                    <span>{{ $fitLabel }}</span>
                                    <span class="tabular-nums text-primary-700">{{ $pct }}%</span>
                                </div>
                                <div class="h-2 rounded-full bg-surface-border overflow-hidden">
                                    <div class="h-full bg-primary-600 rounded-full" style="width: {{ $pct }}%"></div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>
            @endif

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {{-- Reviews List --}}
                <div class="lg:col-span-7 divide-y divide-surface-border/70">
                    @forelse($product->reviews as $review)
                        <div class="py-4 first:pt-0 last:pb-0 space-y-2">
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex items-center gap-2.5">
                                    <div class="w-8 h-8 rounded-full bg-charcoal-heading text-white text-xs font-bold flex items-center justify-center">
                                        {{ mb_substr($review->user?->name ?? 'ع', 0, 1) }}
                                    </div>
                                    <span class="text-xs font-bold text-charcoal-heading">{{ $review->user?->name ?? 'عميل موثق' }}</span>
                                    @if($review->fit_feedback_label)
                                        <span class="px-2.5 py-0.5 rounded-full bg-canvas-subtle border border-surface-border text-[11px] font-bold text-charcoal-muted">
                                            {{ $review->fit_feedback_label }}
                                        </span>
                                    @endif
                                </div>
                                <span class="text-[11px] text-charcoal-light">{{ $review->created_at?->diffForHumans() }}</span>
                            </div>

                            <div class="flex text-primary-600">
                                @for($i = 1; $i <= 5; $i++)
                                    <svg class="w-3.5 h-3.5 {{ $i <= (int) $review->rating ? 'fill-current' : 'text-surface-border fill-current' }}" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                    </svg>
                                @endfor
                            </div>

                            @if($review->comment)
                                <p class="text-xs text-charcoal leading-relaxed">{{ $review->comment }}</p>
                            @endif
                        </div>
                    @empty
                        <p class="text-xs text-charcoal-muted py-4">لا توجد تقييمات حتى الآن. كن أول من يشارك تجربته مع هذه القطعة.</p>
                    @endforelse
                </div>

                {{-- Review Submission Form --}}
                <div class="lg:col-span-5 p-5 rounded-2xl bg-canvas-base border border-surface-border space-y-4">
                    <h3 class="text-sm font-bold text-charcoal-heading">أضف تقييمك</h3>

                    @auth
                        <form @submit.prevent="submitReview()" class="space-y-4">
                            <div>
                                <span class="block text-xs font-bold text-charcoal-heading mb-1.5">التقييم العام</span>
                                <div class="flex items-center gap-1">
                                    @for($i = 1; $i <= 5; $i++)
                                        <button type="button"
                                                @click="rating = {{ $i }}"
                                                class="w-9 h-9 inline-flex items-center justify-center rounded-lg cursor-pointer"
                                                :class="rating >= {{ $i }} ? 'text-primary-600' : 'text-surface-border'"
                                                aria-label="{{ $i }} نجوم">
                                            <svg class="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                            </svg>
                                        </button>
                                    @endfor
                                </div>
                            </div>

                            <div>
                                <span class="block text-xs font-bold text-charcoal-heading mb-1.5">كيف كان المقاس؟</span>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    @foreach($fitFeedbackOptions as $fitKey => $fitLabel)
                                        <button type="button"
                                                @click="fit_feedback = @js($fitKey)"
                                                class="min-h-[38px] px-2.5 py-2 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer"
                                                :class="fit_feedback === @js($fitKey) ? 'bg-charcoal-heading text-white border-charcoal-heading' : 'bg-white text-charcoal-heading border-surface-border hover:border-primary-400'">
                                            {{ $fitLabel }}
                                        </button>
                                    @endforeach
                                </div>
                            </div>

                            <div>
                                <label for="reviewComment" class="block text-xs font-bold text-charcoal-heading mb-1.5">تعليقك (اختياري)</label>
                                <textarea id="reviewComment" x-model="comment" rows="3" placeholder="شارك رأيك حول الخامة والمقاس..."
                                          class="w-full px-3.5 py-2.5 text-xs bg-white border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600"></textarea>
                            </div>

                            <button type="submit"
                                    :disabled="submitting"
                                    class="w-full py-2.5 px-4 min-h-[40px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50">
                                <span x-text="submitting ? 'جاري الإرسال...' : 'نشر التقييم'">نشر التقييم</span>
                            </button>
                        </form>
                    @else
                        <p class="text-xs text-charcoal-muted">يرجى تسجيل الدخول لإضافة تقييم وملاحظة حول المقاس.</p>
                        <a href="{{ route('login') }}"
                           class="inline-flex items-center justify-center px-5 py-2.5 min-h-[38px] rounded-xl bg-charcoal-heading hover:bg-primary-700 text-white text-xs font-bold transition-colors">
                            تسجيل الدخول
                        </a>
                    @endauth
                </div>
            </div>
        </section>

        {{-- Related Products --}}
        @if($relatedProducts->isNotEmpty())
            <section class="space-y-4">
                <h2 class="text-xl font-bold text-charcoal-heading">قطع مشابهة قد تعجبك</h2>
                <div data-fashion-grid class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
                    @foreach($relatedProducts as $related)
                        <x-storefront.ui.product-card :product="$related" />
                    @endforeach
                </div>
            </section>
        @endif
    </div>

    {{-- Size Guide Modal --}}
    <x-storefront.size-guide-modal :sizeGuide="$product->category?->sizeGuide" />
</div>
@endsection
