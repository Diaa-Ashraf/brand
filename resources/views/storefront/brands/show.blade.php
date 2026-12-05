@extends('layouts.storefront')

@section('title', $brand->name . ' | الماركات المختارة | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', $brand->description ?: ('تسوق جميع موديلات ومنتجات ' . $brand->name . ' لدى ' . settings('site_name', 'سَديم للأزياء') . '.'))

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">

        {{-- Brand Header --}}
        <div class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-5 min-w-0 flex-1">
                <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-canvas-base border border-surface-border p-3 flex items-center justify-center shrink-0 overflow-hidden">
                    @if($brand->image_url)
                        <img src="{{ $brand->image_url }}" alt="{{ $brand->name }}" class="w-full h-full object-contain">
                    @else
                        <span class="text-2xl font-bold text-primary-700">{{ mb_substr($brand->name, 0, 2, 'UTF-8') }}</span>
                    @endif
                </div>
                <div class="space-y-1.5">
                    <div class="flex items-center gap-2 text-xs text-charcoal-muted">
                        <a href="{{ route('brands.index') }}" class="hover:text-primary-700 font-bold">الماركات</a>
                        <span>/</span>
                        <span class="text-charcoal-heading font-bold">{{ $brand->name }}</span>
                    </div>
                    <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading">{{ $brand->name }}</h1>
                    @if($brand->description)
                        <p class="text-xs sm:text-sm text-charcoal-muted max-w-2xl leading-relaxed">{{ $brand->description }}</p>
                    @endif
                </div>
            </div>

            <div class="flex items-center gap-3 shrink-0">
                <form method="GET" action="{{ route('brands.show', $brand->slug) }}" class="flex items-center gap-2">
                    <label for="brand-sort" class="text-xs font-bold text-charcoal-muted">الترتيب:</label>
                    <select id="brand-sort" name="sort" onchange="this.form.submit()"
                            class="px-3.5 py-2 min-h-[38px] text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600 cursor-pointer">
                        <option value="latest" @selected($sort === 'latest')>الأحدث</option>
                        <option value="featured" @selected($sort === 'featured')>المميزة</option>
                        <option value="price_low" @selected($sort === 'price_low')>السعر: من الأقل</option>
                        <option value="price_high" @selected($sort === 'price_high')>السعر: من الأعلى</option>
                        <option value="name" @selected($sort === 'name')>الاسم: أ - ي</option>
                    </select>
                </form>
            </div>
        </div>

        {{-- Brand Products --}}
        @if($products->isNotEmpty())
            <div data-fashion-grid class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                @foreach($products as $product)
                    <x-storefront.ui.product-card :product="$product" />
                @endforeach
            </div>

            @if($products->hasPages())
                <div class="pt-4">
                    {{ $products->links() }}
                </div>
            @endif
        @else
            <div class="bg-white border border-surface-border rounded-2xl p-12 text-center space-y-3">
                <h2 class="text-lg font-bold text-charcoal-heading">لا توجد منتجات متاحة لهذه الماركة حالياً</h2>
                <a href="{{ route('shop') }}" class="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-bold">
                    استكشف بقية الماركات
                </a>
            </div>
        @endif
    </div>
</div>
@endsection
