@extends('layouts.storefront')

@section('title', 'اللوك بوك | تسوق بالإطلالة | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', 'اكتشف إطلالات جاهزة من تنسيق خبراء ' . settings('site_name', 'سَديم للأزياء') . ' واشترِ كل قطع اللوك بضغطة واحدة.')

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div class="bg-white border border-surface-border rounded-2xl p-6 sm:p-10 shadow-sm flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="space-y-2">
                <span class="text-xs font-bold text-primary-600">التسوق بالإطلالة</span>
                <h1 class="text-2xl sm:text-4xl font-bold text-charcoal-heading">اللوك بوك (Lookbook)</h1>
                <p class="text-xs sm:text-sm text-charcoal-muted max-w-xl">
                    اضغط على أي إطلالة لاستكشاف القطع المكونة لها بالتفصيل مع إمكانية إضافة اللوك بالكامل للسلة.
                </p>
            </div>
            <a href="{{ route('collections.index') }}"
               class="px-5 py-2.5 min-h-[40px] rounded-xl border border-surface-border bg-canvas-base hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center justify-center shrink-0">
                تصفح المجموعات
            </a>
        </div>

        @if($lookbooks->isNotEmpty())
            <div data-fashion-grid class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($lookbooks as $lookbook)
                    <a data-fashion-card
                       href="{{ route('lookbook.show', $lookbook->slug) }}"
                       class="group bg-white border border-surface-border hover:border-primary-500 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
                        <div class="relative aspect-[3/4] bg-charcoal-heading overflow-hidden">
                            @if($lookbook->image_url)
                                <img src="{{ $lookbook->image_url }}" alt="{{ $lookbook->title }}" loading="lazy"
                                     class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-95">
                            @endif
                            <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/85 via-transparent to-transparent"></div>
                            @if($lookbook->collection)
                                <span class="absolute top-3 start-3 px-3 py-1 rounded-full bg-white/95 text-charcoal-heading text-[11px] font-bold">
                                    {{ $lookbook->collection->name }}
                                </span>
                            @endif
                            <div class="absolute inset-x-0 bottom-0 p-5 text-white space-y-1">
                                <h2 class="text-lg font-bold">{{ $lookbook->title }}</h2>
                                @if($lookbook->subtitle)
                                    <p class="text-xs text-accent-200 line-clamp-1">{{ $lookbook->subtitle }}</p>
                                @endif
                            </div>
                        </div>

                        <div class="p-4 flex items-center justify-between text-xs font-bold">
                            <span class="text-secondary-700 tabular-nums">{{ $lookbook->items_count }} قطع منسقة</span>
                            <span class="text-primary-700 inline-flex items-center gap-1">
                                عرض الإطلالة
                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                </svg>
                            </span>
                        </div>
                    </a>
                @endforeach
            </div>
        @else
            <div class="bg-white border border-surface-border rounded-2xl p-12 text-center space-y-3">
                <h2 class="text-lg font-bold text-charcoal-heading">لا توجد إطلالات منشورة حالياً</h2>
                <a href="{{ route('shop') }}" class="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-bold">
                    تصفح المنتجات
                </a>
            </div>
        @endif
    </div>
</div>
@endsection
