@extends('layouts.storefront')

@section('title', $category->name . ' | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
@php
    $safeMinPrice = is_scalar(request('min_price')) ? (string) request('min_price') : '';
    $safeMaxPrice = is_scalar(request('max_price')) ? (string) request('max_price') : '';

    $activeFiltersCount = 0;
    if (request('brand_id') || ! empty(request('brands'))) $activeFiltersCount++;
    if (request('color_id') || ! empty(request('colors'))) $activeFiltersCount++;
    if (request('size_id') || ! empty(request('sizes'))) $activeFiltersCount++;
    if (request('gender')) $activeFiltersCount++;
    if (request('fit')) $activeFiltersCount++;
    if (request('deals_only')) $activeFiltersCount++;
    if (request('in_stock')) $activeFiltersCount++;
    if ($safeMinPrice !== '' || $safeMaxPrice !== '') $activeFiltersCount++;
@endphp

<div class="bg-canvas-base min-h-screen py-6 sm:py-8"
     dir="rtl"
     x-data="{ mobileFiltersOpen: false }">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">

        {{-- Category Dark 3D Atelier Header --}}
        <div data-reveal-3d class="relative overflow-hidden bg-[#262220] text-white border border-[#D9B98C]/30 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10">
                <nav class="flex items-center gap-2 text-xs text-[#D9B98C] mb-2">
                    <a href="{{ route('site.home') }}" class="hover:text-white transition-colors">الرئيسية</a>
                    <span>/</span>
                    <a href="{{ route('categories.index') }}" class="hover:text-white transition-colors">التصنيفات</a>
                    <span>/</span>
                    <span class="text-white font-bold">{{ $category->name }}</span>
                </nav>
                <h1 class="text-2xl sm:text-4xl font-black text-white">{{ $category->name }}</h1>
                @if($category->description)
                    <p class="text-xs sm:text-sm text-[#EFE7DA]/80 mt-1.5">{{ $category->description }}</p>
                @endif
            </div>

            <div class="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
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

                <span class="text-xs text-[#EFE7DA]/80">
                    النتائج: <strong class="text-[#D9B98C] font-bold tabular-nums">{{ $products->total() }}</strong> قطعة
                </span>

                <select onchange="window.location.href = this.value"
                        aria-label="ترتيب المنتجات"
                        class="py-2.5 px-3 text-xs font-bold bg-[#1C1816] border border-[#D9B98C]/35 rounded-xl text-white focus:outline-none focus:border-primary-500 cursor-pointer">
                    <option value="{{ route('category.product', array_merge(['id' => $category->id], request()->query(), ['sort' => 'latest', 'page' => null])) }}" @selected($sort === 'latest')>الأحدث</option>
                    <option value="{{ route('category.product', array_merge(['id' => $category->id], request()->query(), ['sort' => 'featured', 'page' => null])) }}" @selected($sort === 'featured')>المميزة</option>
                    <option value="{{ route('category.product', array_merge(['id' => $category->id], request()->query(), ['sort' => 'price_low', 'page' => null])) }}" @selected($sort === 'price_low')>السعر: الأقل</option>
                    <option value="{{ route('category.product', array_merge(['id' => $category->id], request()->query(), ['sort' => 'price_high', 'page' => null])) }}" @selected($sort === 'price_high')>السعر: الأعلى</option>
                    <option value="{{ route('category.product', array_merge(['id' => $category->id], request()->query(), ['sort' => 'name', 'page' => null])) }}" @selected($sort === 'name')>أبجدياً</option>
                </select>
            </div>
        </div>

        {{-- Sidebar + Products Grid --}}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-3">
                <x-storefront.filter-drawer
                    :action="route('category.product', $category->id)"
                    :filterOptions="$filterOptions"
                    :fixedCategoryId="$category->id"
                    :activeFiltersCount="$activeFiltersCount" />
            </div>

            <main class="lg:col-span-9 space-y-6">
                @if($products->isNotEmpty())
                    <div data-fashion-grid class="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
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
                    <div class="bg-white border border-surface-border rounded-2xl p-10 text-center space-y-3">
                        <h3 class="text-base font-bold text-charcoal-heading">لا توجد منتجات في هذا التصنيف مطابقة للفلاتر</h3>
                        <a href="{{ route('category.product', $category->id) }}"
                           class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">
                            إعادة ضبط الفلاتر
                        </a>
                    </div>
                @endif
            </main>
        </div>
    </div>
</div>
@endsection
