@php
    $sections = $filterOptions['sections'] ?? collect();
    $safeSearch = is_scalar(request('search', request('q'))) ? trim((string) request('search', request('q'))) : '';
    $safeMinPrice = is_scalar(request('min_price')) ? (string) request('min_price') : '';
    $safeMaxPrice = is_scalar(request('max_price')) ? (string) request('max_price') : '';

    $activeFiltersCount = 0;
    if (request('section_id') || request('section')) $activeFiltersCount++;
    if (request('category_id') || ! empty(request('categories'))) $activeFiltersCount++;
    if (request('brand_id') || ! empty(request('brands'))) $activeFiltersCount++;
    if (request('color_id') || ! empty(request('colors'))) $activeFiltersCount++;
    if (request('size_id') || ! empty(request('sizes'))) $activeFiltersCount++;
    if (request('gender')) $activeFiltersCount++;
    if (request('fit')) $activeFiltersCount++;
    if (request('deals_only')) $activeFiltersCount++;
    if (request('in_stock')) $activeFiltersCount++;
    if ($safeMinPrice !== '' || $safeMaxPrice !== '') $activeFiltersCount++;
    if ($safeSearch !== '') $activeFiltersCount++;
    $shopShowcaseProducts = $products->take(8);
    $rackGarments = [
        ['img' => 'assets/fashion/rack-garment-1.webp', 'name' => 'بولو تريكو زيتوني', 'price' => '1,290 ج.م'],
        ['img' => 'assets/fashion/rack-garment-2.webp', 'name' => 'سويتر ميرينو رملي', 'price' => '1,450 ج.م'],
        ['img' => 'assets/fashion/rack-garment-3.webp', 'name' => 'أوفرشيرت مبطن زيتوني', 'price' => '2,290 ج.م'],
        ['img' => 'assets/fashion/rack-garment-4.webp', 'name' => 'هاي نك إسبريسو', 'price' => '1,590 ج.م'],
        ['img' => 'assets/fashion/rack-garment-5.webp', 'name' => 'بليزر كتان تيراكوتا', 'price' => '2,650 ج.م'],
        ['img' => 'assets/fashion/rack-garment-6.webp', 'name' => 'قميص كتان عاجي', 'price' => '1,180 ج.م'],
        ['img' => 'assets/fashion/rack-garment-7.webp', 'name' => 'بولو تريكو بسوستة', 'price' => '1,690 ج.م'],
        ['img' => 'assets/fashion/rack-garment-8.webp', 'name' => 'معطف ترنش رملي', 'price' => '2,890 ج.م'],
    ];
    $showcaseList = $shopShowcaseProducts->values();
@endphp

<div class="bg-canvas-base min-h-screen py-5 sm:py-7"
     dir="rtl"
     x-data="{ mobileFiltersOpen: false, viewMode: 'grid' }">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">

        {{-- 3D Hanging Clothing Rack Showcase (Matches Studio Rail Aesthetic) --}}
        <section data-shop-rack
                 class="relative overflow-hidden rounded-3xl border border-surface-border bg-gradient-to-b from-[#FAF7F2] via-[#F4EEE4] to-[#E9E0D2] shadow-sm">
            {{-- Subtle Top Atelier Label --}}
            <div class="px-5 sm:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-3 text-xs">
                    <span class="font-black text-charcoal-heading tracking-wide">التشكيلة المختارة</span>
                    <span class="text-charcoal-light">·</span>
                    <span class="text-charcoal-muted font-medium">مرّر على أي قطعة لمعاينتها أو اضغط للتسوق</span>
                </div>
                <span class="text-[11px] font-bold text-primary-700 tabular-nums">{{ $products->total() }} قطعة متاحة</span>
            </div>

            {{-- Studio Rail & Hanging Garments Viewport --}}
            <div class="shop-rack-viewport relative w-full pt-8 pb-6 sm:pb-8 overflow-hidden select-none">
                {{-- Metallic Horizontal Clothing Rod --}}
                <div class="shop-rack-rail absolute top-[46px] inset-x-0 h-[5px] z-10 pointer-events-none"></div>

                {{-- Auto-Gliding Track of Hanging Garments --}}
                <div class="shop-rack-track flex items-start justify-center gap-1 sm:gap-3 lg:gap-4 w-max mx-auto px-6" dir="ltr">
                    @foreach([0, 1] as $copyIdx)
                        @foreach($rackGarments as $gIdx => $rackItem)
                            @php
                                $linkedProduct = $showcaseList->isNotEmpty() ? $showcaseList->get($gIdx % $showcaseList->count()) : null;
                                $displayPrice = $linkedProduct
                                    ? number_format((float) ($linkedProduct->final_price ?? $linkedProduct->discount_price ?? $linkedProduct->price), 0) . ' ج.م'
                                    : $rackItem['price'];
                                $displayName = $linkedProduct?->name ?? $rackItem['name'];
                            @endphp
                            <button type="button"
                                    data-rack-item
                                    @if($linkedProduct)
                                        @click="$dispatch('open-quick-view', { id: {{ $linkedProduct->id }} })"
                                    @else
                                        onclick="window.location.href='{{ route('shop') }}'"
                                    @endif
                                    aria-label="{{ $displayName }} - {{ $displayPrice }}"
                                    class="shop-rack-hanger group relative flex flex-col items-center shrink-0 w-[138px] sm:w-[162px] lg:w-[180px] cursor-pointer focus:outline-none">
                                {{-- Top Price Tag Badge Over the Rod --}}
                                <span class="shop-rack-tag relative z-30 mb-1 px-2.5 py-0.5 rounded-md bg-[#262220] text-white text-[10px] font-black shadow-md tabular-nums whitespace-nowrap" dir="rtl">
                                    {{ $displayPrice }}
                                </span>

                                {{-- Wire Hanger Hook + Bar --}}
                                <svg class="shop-rack-hook relative z-20 w-14 h-7 text-[#7A7168] -mb-2 pointer-events-none" viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                                    <path d="M32 2c0 3-4 4-4 7a4 4 0 008 0M32 13L8 28h48L32 13z"/>
                                </svg>

                                {{-- Garment Image Rotated in 3D on the Rail (Spins Front on Hover) --}}
                                <div class="shop-rack-garment-wrap relative z-10 w-full h-[210px] sm:h-[245px] lg:h-[275px] flex items-start justify-center">
                                    <img src="{{ asset($rackItem['img']) }}"
                                         alt="{{ $displayName }}"
                                         loading="eager"
                                         class="h-full w-auto object-contain drop-shadow-[0_14px_22px_rgba(38,34,32,0.18)]">
                                </div>

                                {{-- Hover Product Name Pill --}}
                                <span class="shop-rack-name mt-2 px-3 py-1 rounded-full bg-white/95 border border-surface-border text-[11px] font-bold text-charcoal-heading shadow-md truncate max-w-[160px] opacity-0 translate-y-1 transition-all duration-200 pointer-events-none" dir="rtl">
                                    {{ $displayName }}
                                </span>
                            </button>
                        @endforeach
                    @endforeach
                </div>
            </div>

            {{-- Compact Bottom Controls & Quick Category Strip --}}
            <div class="px-5 sm:px-8 py-3.5 bg-white/80 backdrop-blur-sm border-t border-surface-border flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
                    <a href="{{ route('shop', request()->except(['section_id', 'section', 'page'])) }}"
                       class="px-3.5 py-1.5 min-h-[34px] inline-flex items-center rounded-full text-xs font-bold shrink-0 border transition-colors {{ ! request('section_id') && ! request('section') ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-charcoal-heading border-surface-border hover:border-primary-500' }}">
                        الكل
                    </a>
                    <a href="{{ route('shop', array_merge(request()->query(), ['deals_only' => request()->boolean('deals_only') ? null : 1, 'page' => null])) }}"
                       class="px-3.5 py-1.5 min-h-[34px] inline-flex items-center rounded-full text-xs font-bold shrink-0 border transition-colors {{ request()->boolean('deals_only') ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-primary-700 border-primary-300 hover:bg-primary-50' }}">
                        عروض الموسم
                    </a>
                    @foreach($sections as $section)
                        <a href="{{ route('shop', array_merge(request()->except(['section_id', 'section', 'page']), ['section_id' => $section->id])) }}"
                           class="px-3.5 py-1.5 min-h-[34px] inline-flex items-center gap-1.5 rounded-full text-xs font-bold shrink-0 border transition-colors {{ is_numeric(request('section_id')) && (int) request('section_id') === $section->id ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-charcoal-heading border-surface-border hover:border-primary-500' }}">
                            <span>{{ $section->name }}</span>
                            <span class="text-[10px] opacity-75 tabular-nums">({{ $section->products_count }})</span>
                        </a>
                    @endforeach
                </div>

                <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <button type="button"
                            @click="mobileFiltersOpen = true"
                            class="lg:hidden px-3.5 py-2 min-h-[36px] rounded-xl border border-surface-border bg-white text-charcoal-heading text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                        <span>الفلاتر</span>
                        @if($activeFiltersCount > 0)
                            <span class="px-1.5 py-0.5 rounded-full bg-primary-600 text-white text-[10px] tabular-nums">{{ $activeFiltersCount }}</span>
                        @endif
                    </button>

                    <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-canvas-subtle border border-surface-border">
                        <button type="button"
                                @click="viewMode = 'grid'"
                                :data-active="viewMode === 'grid' ? '1' : '0'"
                                data-active="1"
                                class="shop-view-btn px-3 py-1 min-h-[32px] rounded-lg text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                            شبكة 3D
                        </button>
                        <button type="button"
                                @click="viewMode = 'showcase'"
                                :data-active="viewMode === 'showcase' ? '1' : '0'"
                                data-active="0"
                                class="shop-view-btn px-3 py-1 min-h-[32px] rounded-lg text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                            ممر عرض 3D
                        </button>
                    </div>

                    <select id="shopSortSelect"
                            onchange="window.location.href = this.value"
                            aria-label="ترتيب المنتجات"
                            class="py-1.5 px-3 min-h-[36px] text-xs font-bold bg-white border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-500 cursor-pointer">
                        <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'latest', 'page' => null])) }}" @selected($sort === 'latest')>الأحدث وصولاً</option>
                        <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'featured', 'page' => null])) }}" @selected($sort === 'featured')>الأكثر تميزاً</option>
                        <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_low', 'page' => null])) }}" @selected($sort === 'price_low')>السعر: من الأقل</option>
                        <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_high', 'page' => null])) }}" @selected($sort === 'price_high')>السعر: من الأعلى</option>
                        <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'name', 'page' => null])) }}" @selected($sort === 'name')>الاسم (أ - ي)</option>
                    </select>
                </div>
            </div>
        </section>

        {{-- 2-Column Layout: Filter Sidebar/Drawer + Catalog Grid --}}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-3">
                <x-storefront.filter-drawer
                    :action="route('shop')"
                    :filterOptions="$filterOptions"
                    :activeFiltersCount="$activeFiltersCount" />
            </div>

            <main class="lg:col-span-9 space-y-6 scene-3d">
                @if($products->isNotEmpty())
                    <div data-fashion-grid
                         :class="viewMode === 'showcase' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7 shop-showcase-mode' : 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5'"
                         class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                        @foreach($products as $product)
                            <x-storefront.ui.product-card :product="$product" />
                        @endforeach
                    </div>

                    @if($products->hasPages())
                        <div class="pt-4 flex justify-center">
                            {{ $products->links() }}
                        </div>
                    @endif
                @else
                    <div class="bg-white border border-surface-border rounded-2xl p-10 sm:p-14 text-center space-y-4">
                        <div class="w-14 h-14 mx-auto rounded-2xl bg-canvas-subtle border border-surface-border text-primary-600 flex items-center justify-center">
                            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </div>
                        <h3 class="text-lg font-bold text-charcoal-heading">لا توجد قطع مطابقة للفلاتر المختارة</h3>
                        <p class="text-xs sm:text-sm text-charcoal-muted max-w-md mx-auto">
                            جرب تعديل نطاق السعر أو إزالة بعض الألوان والمقاسات لاستعراض بقية التشكيلة.
                        </p>
                        <div>
                            <a href="{{ route('shop') }}"
                               class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">
                                عرض جميع المنتجات
                            </a>
                        </div>
                    </div>
                @endif
            </main>
        </div>
    </div>
</div>
