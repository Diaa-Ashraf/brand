@extends('layouts.storefront')

@section('title', 'الماركات المختارة | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', 'تصفح الماركات المختارة في ' . settings('site_name', 'سَديم للأزياء') . ' وتسوق أحدث القطع الأصلية.')

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div class="bg-white border border-surface-border rounded-2xl p-6 sm:p-10 shadow-sm flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="space-y-2">
                <span class="text-xs font-bold text-primary-600">شركاء الأناقة</span>
                <h1 class="text-2xl sm:text-4xl font-bold text-charcoal-heading">دليل الماركات</h1>
                <p class="text-xs sm:text-sm text-charcoal-muted max-w-xl">
                    مجموعة منتقاة من دور الأزياء والعلامات التجارية الموثوقة بخامات طبيعية وتشطيبات عالية الجودة.
                </p>
            </div>
            <a href="{{ route('shop') }}"
               class="px-5 py-2.5 min-h-[40px] rounded-xl border border-surface-border bg-canvas-base hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center justify-center shrink-0">
                تصفح المتجر بالكامل
            </a>
        </div>

        @if($brands->isNotEmpty())
            <div data-fashion-grid class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                @foreach($brands as $brand)
                    <a data-fashion-card
                       href="{{ route('brands.show', $brand->slug) }}"
                       class="group bg-white border border-surface-border hover:border-primary-500 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4">
                        <div class="flex items-center gap-4">
                            <div class="w-16 h-16 rounded-xl bg-canvas-base border border-surface-border p-2 flex items-center justify-center shrink-0 overflow-hidden">
                                @if($brand->image_url)
                                    <img src="{{ $brand->image_url }}" alt="{{ $brand->name }}" loading="lazy" class="w-full h-full object-contain">
                                @else
                                    <span class="text-lg font-bold text-primary-700">{{ mb_substr($brand->name, 0, 2, 'UTF-8') }}</span>
                                @endif
                            </div>
                            <div class="min-w-0">
                                <h2 class="text-base font-bold text-charcoal-heading group-hover:text-primary-700 truncate transition-colors">{{ $brand->name }}</h2>
                                <span class="text-xs font-bold text-secondary-700 tabular-nums">{{ $brand->active_products_count }} قطعة متاحة</span>
                            </div>
                        </div>

                        @if($brand->description)
                            <p class="text-xs text-charcoal-muted line-clamp-2 leading-relaxed">{{ $brand->description }}</p>
                        @endif

                        <div class="pt-3 border-t border-surface-border flex items-center justify-between text-xs font-bold text-primary-700">
                            <span>عرض تشكيلة الماركة</span>
                            <svg class="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </div>
                    </a>
                @endforeach
            </div>
        @else
            <div class="bg-white border border-surface-border rounded-2xl p-12 text-center space-y-3">
                <h2 class="text-lg font-bold text-charcoal-heading">لا توجد ماركات مضافة حالياً</h2>
                <p class="text-xs text-charcoal-muted">سيتم إضافة العلامات التجارية المختارة قريباً.</p>
                <a href="{{ route('shop') }}" class="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-bold">
                    العودة للتسوق
                </a>
            </div>
        @endif
    </div>
</div>
@endsection
