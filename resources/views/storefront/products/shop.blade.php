@extends('layouts.storefront')

@section('title', 'تسوق الأزياء | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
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
@endphp

<div class="bg-canvas-base min-h-screen py-6 sm:py-8"
     dir="rtl"
     x-data="{ mobileFiltersOpen: false }">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">

        {{-- Dark Espresso 3D Atelier Shop Header --}}
        <div data-reveal-3d class="relative overflow-hidden bg-[#262220] text-white border border-[#D9B98C]/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
            <div data-atelier-banner-3d class="hidden md:block absolute inset-0 w-full h-full opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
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
                        <strong class="text-[#D9B98C] tabular-nums">{{ $products->total() }}</strong> قطعة متاحة للتصفح
                    </p>
                </div>

                {{-- Sort & Mobile Filter Trigger --}}
                <div class="flex flex-wrap items-center gap-3">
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

                    <div class="flex items-center gap-2">
                        <label for="shopSortSelect" class="text-xs font-bold text-[#EFE7DA]/80 hidden sm:inline">ترتيب حسب:</label>
                        <select id="shopSortSelect"
                                onchange="window.location.href = this.value"
                                class="py-2.5 px-3 text-xs font-bold bg-[#1C1816] border border-[#D9B98C]/35 rounded-xl text-white focus:outline-none focus:border-primary-500 cursor-pointer">
                            <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'latest', 'page' => null])) }}" @selected($sort === 'latest')>الأحدث وصولاً</option>
                            <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'featured', 'page' => null])) }}" @selected($sort === 'featured')>الأكثر تميزاً</option>
                            <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_low', 'page' => null])) }}" @selected($sort === 'price_low')>السعر: من الأقل</option>
                            <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'price_high', 'page' => null])) }}" @selected($sort === 'price_high')>السعر: من الأعلى</option>
                            <option value="{{ route('shop', array_merge(request()->query(), ['sort' => 'name', 'page' => null])) }}" @selected($sort === 'name')>الاسم (أ - ي)</option>
                        </select>
                    </div>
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

            <main class="lg:col-span-9 space-y-6">
                @if($products->isNotEmpty())
                    <div data-fashion-grid class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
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
@endsection
