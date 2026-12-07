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
    $shopShowcaseProducts = $products->take(5);
@endphp

<div class="bg-canvas-base min-h-screen py-6 sm:py-8"
     dir="rtl"
     x-data="{ mobileFiltersOpen: false, viewMode: 'grid' }">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">

        {{-- Dark Espresso 3D Interactive Atelier Shop Stage --}}
        <div data-reveal-3d
             data-shop-3d-stage
             class="relative overflow-hidden bg-[#262220] text-white border border-[#D9B98C]/30 rounded-3xl p-5 sm:p-8 shadow-xl space-y-5">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div class="lg:col-span-6 space-y-5">
                    <div>
                        <nav class="flex items-center gap-2 text-xs text-[#D9B98C] mb-2">
                            <a href="{{ route('site.home') }}" class="hover:text-white transition-colors">الرئيسية</a>
                            <span>/</span>
                            <span class="text-white font-bold">المتجر</span>
                        </nav>
                        <h1 class="text-2xl sm:text-4xl font-black text-white">
                            تشكيلة الأزياء الكاملة
                        </h1>
                        <p class="text-xs sm:text-sm text-[#EFE7DA]/80 mt-1.5">
                            @if($safeSearch !== '')
                                نتائج البحث عن "<strong class="text-[#D9B98C]">{{ $safeSearch }}</strong>" —
                            @endif
                            <strong class="text-[#D9B98C] tabular-nums">{{ $products->total() }}</strong> قطعة متاحة في صالة العرض
                        </p>
                    </div>

                    {{-- Controls Row: View Mode Switcher + Sort + Mobile Filters --}}
                    <div class="flex flex-wrap items-center gap-2.5">
                        <button type="button"
                                @click="mobileFiltersOpen = true"
                                class="lg:hidden px-4 py-2.5 min-h-[40px] rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-colors">
                            <svg class="w-4 h-4 text-[#D9B98C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                            </svg>
                            <span>الفلاتر</span>
                            @if($activeFiltersCount > 0)
                                <span class="px-1.5 py-0.5 rounded-full bg-primary-600 text-white text-[10px] tabular-nums">{{ $activeFiltersCount }}</span>
                            @endif
                        </button>

                        <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-[#1C1816] border border-[#D9B98C]/25">
                            <button type="button"
                                    @click="viewMode = 'grid'"
                                    :data-active="viewMode === 'grid' ? '1' : '0'"
                                    data-active="1"
                                    class="shop-view-btn px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-[#EFE7DA] transition-colors cursor-pointer">
                                شبكة 3D
                            </button>
                            <button type="button"
                                    @click="viewMode = 'showcase'"
                                    :data-active="viewMode === 'showcase' ? '1' : '0'"
                                    data-active="0"
                                    class="shop-view-btn px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-bold text-[#EFE7DA] transition-colors cursor-pointer">
                                ممر عرض 3D
                            </button>
                        </div>

                        <div class="flex items-center gap-2">
                            <label for="shopSortSelect" class="text-xs font-bold text-[#EFE7DA]/80 hidden sm:inline">ترتيب:</label>
                            <select id="shopSortSelect"
                                    onchange="window.location.href = this.value"
                                    class="py-2.5 px-3 min-h-[40px] text-xs font-bold bg-[#1C1816] border border-[#D9B98C]/35 rounded-xl text-white focus:outline-none focus:border-primary-500 cursor-pointer">
                                <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'latest', 'page' => null])) }}" @selected($sort === 'latest')>الأحدث وصولاً</option>
                                <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'featured', 'page' => null])) }}" @selected($sort === 'featured')>الأكثر تميزاً</option>
                                <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_low', 'page' => null])) }}" @selected($sort === 'price_low')>السعر: من الأقل</option>
                                <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_high', 'page' => null])) }}" @selected($sort === 'price_high')>السعر: من الأعلى</option>
                                <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'name', 'page' => null])) }}" @selected($sort === 'name')>الاسم (أ - ي)</option>
                            </select>
                        </div>
                    </div>

                    @if($shopShowcaseProducts->isNotEmpty())
                        @php
                            $firstShowcase = $shopShowcaseProducts->first();
                            $firstShowcasePrice = number_format((float) ($firstShowcase->final_price ?? $firstShowcase->discount_price ?? $firstShowcase->price), 0) . ' ج.م';
                        @endphp
                        {{-- Active 3D Spotlight Info Pill --}}
                        <div class="rounded-2xl bg-[#1C1816]/85 border border-[#D9B98C]/30 p-4 flex flex-wrap items-center justify-between gap-3">
                            <div class="min-w-0 flex-1 space-y-0.5">
                                <div class="flex items-center gap-2 text-[11px] font-bold text-[#D9B98C]">
                                    <span data-shop-3d-counter class="tabular-nums">01 / {{ str_pad((string) $shopShowcaseProducts->count(), 2, '0', STR_PAD_LEFT) }}</span>
                                    <span>·</span>
                                    <span>القطعة النشطة في المدار</span>
                                </div>
                                <h2 data-shop-3d-title class="text-sm sm:text-base font-black text-white truncate">{{ $firstShowcase->name }}</h2>
                            </div>
                            <div class="flex items-center gap-3 shrink-0">
                                <span data-shop-3d-price class="text-sm font-black text-[#D9B98C] tabular-nums">{{ $firstShowcasePrice }}</span>
                                <a href="{{ route('product.show', $firstShowcase->slug ?: $firstShowcase->id) }}#stage-3d"
                                   data-shop-3d-link
                                   class="px-4 py-2 min-h-[40px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold inline-flex items-center justify-center transition-colors">
                                    معاينة 3D
                                </a>
                            </div>
                        </div>
                    @endif
                </div>

                {{-- Interactive 3D Shop Revolving Showroom --}}
                <div class="lg:col-span-6 space-y-3">
                    @if($shopShowcaseProducts->isNotEmpty())
                        <div class="relative h-[280px] sm:h-[320px] lg:h-[340px] rounded-2xl border border-[#D9B98C]/35 bg-[#1C1816] shadow-2xl overflow-hidden">
                            <div class="absolute top-3 start-3 z-20 px-3 py-1 rounded-full bg-[#262220]/90 border border-[#D9B98C]/35 text-[10px] font-bold text-[#D9B98C] pointer-events-none">
                                حامل الأتيليه 3D · اسحب للتأرجح والتدوير أو اضغط على الفاترينة
                            </div>

                            <div data-shop-3d-fallback class="absolute inset-0 z-10 flex items-center justify-center">
                                <img src="{{ $shopShowcaseProducts->first()->image_url ?? asset('assets/fashion/hero-editorial.png') }}"
                                     alt="{{ $shopShowcaseProducts->first()->name }}"
                                     class="w-full h-full object-cover opacity-85">
                            </div>

                            <div data-shop-3d-canvas class="showroom-3d-viewport relative z-10 w-full h-full"></div>

                            <div class="absolute bottom-3 end-3 z-20 flex items-center gap-2">
                                <button type="button"
                                        data-shop-3d-prev
                                        aria-label="القطعة السابقة"
                                        class="w-10 h-10 rounded-xl bg-[#262220]/90 hover:bg-primary-600 border border-[#D9B98C]/40 text-white flex items-center justify-center transition-colors cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 5l7 7-7 7"/>
                                    </svg>
                                </button>
                                <button type="button"
                                        data-shop-3d-next
                                        aria-label="القطعة التالية"
                                        class="w-10 h-10 rounded-xl bg-[#262220]/90 hover:bg-primary-600 border border-[#D9B98C]/40 text-white flex items-center justify-center transition-colors cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 19l-7-7 7-7"/>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                            @foreach($shopShowcaseProducts as $sIdx => $sp)
                                @php
                                    $spPrice = number_format((float) ($sp->final_price ?? $sp->discount_price ?? $sp->price), 0) . ' ج.م';
                                    $spImage = $sp->image_url ?? asset('assets/fashion/hero-editorial.png');
                                    $spUrl = route('product.show', $sp->slug ?: $sp->id) . '#stage-3d';
                                @endphp
                                <button type="button"
                                        data-shop-3d-item="{{ $sIdx }}"
                                        data-title="{{ $sp->name }}"
                                        data-price="{{ $spPrice }}"
                                        data-image="{{ $spImage }}"
                                        data-url="{{ $spUrl }}"
                                        data-active="{{ $sIdx === 0 ? '1' : '0' }}"
                                        aria-pressed="{{ $sIdx === 0 ? 'true' : 'false' }}"
                                        class="runway-avatar-btn px-2.5 py-1.5 min-h-[44px] rounded-xl border border-white/15 bg-white/5 hover:border-[#D9B98C] flex items-center gap-2 shrink-0 cursor-pointer">
                                    <img src="{{ $spImage }}" alt="{{ $sp->name }}" class="w-7 h-7 rounded-lg object-cover border border-[#D9B98C]/40 shrink-0">
                                    <span class="text-[11px] font-bold text-white max-w-[120px] truncate">{{ $sp->name }}</span>
                                </button>
                            @endforeach
                        </div>
                    @endif
                </div>
            </div>

            {{-- Quick Section & Offer Pills --}}
            <div class="relative z-10 flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 border-t border-white/15">
                <a href="{{ route('shop', request()->except(['section_id', 'section', 'page'])) }}"
                   class="px-4 py-2 min-h-[38px] inline-flex items-center rounded-full text-xs font-bold shrink-0 border transition-colors {{ ! request('section_id') && ! request('section') ? 'bg-primary-600 text-white border-primary-600' : 'bg-white/5 text-[#EFE7DA] border-white/15 hover:border-[#D9B98C]' }}">
                    الكل
                </a>

                <a href="{{ route('shop', array_merge(request()->query(), ['deals_only' => request()->boolean('deals_only') ? null : 1, 'page' => null])) }}"
                   class="px-4 py-2 min-h-[38px] inline-flex items-center rounded-full text-xs font-bold shrink-0 border transition-colors {{ request()->boolean('deals_only') ? 'bg-primary-600 text-white border-primary-600' : 'bg-white/5 text-[#D9B98C] border-[#D9B98C]/35 hover:bg-white/10' }}">
                    عروض الموسم
                </a>

                @foreach($sections as $section)
                    <a href="{{ route('shop', array_merge(request()->except(['section_id', 'section', 'page']), ['section_id' => $section->id])) }}"
                       class="px-4 py-2 min-h-[38px] inline-flex items-center gap-1.5 rounded-full text-xs font-bold shrink-0 border transition-colors {{ is_numeric(request('section_id')) && (int) request('section_id') === $section->id ? 'bg-primary-600 text-white border-primary-600' : 'bg-white/5 text-[#EFE7DA] border-white/15 hover:border-[#D9B98C]' }}">
                        <span>{{ $section->name }}</span>
                        <span class="text-[10px] opacity-75 tabular-nums">({{ $section->products_count }})</span>
                    </a>
                @endforeach
            </div>
        </div>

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
