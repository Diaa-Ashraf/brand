@extends('layouts.storefront')

@section('title', 'اللوك بوك | تسوق بالإطلالة | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', 'اكتشف إطلالات جاهزة من تنسيق خبراء ' . settings('site_name', 'سَديم للأزياء') . ' واشترِ كل قطع اللوك بضغطة واحدة.')

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">
        <div data-reveal-3d class="relative overflow-hidden rounded-3xl bg-[#262220] text-white border border-[#D9B98C]/30 p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10 space-y-2">
                <span class="text-xs font-bold tracking-widest text-accent-300">التسوق بالإطلالة</span>
                <h1 class="text-2xl sm:text-4xl font-black text-white">اللوك بوك (Lookbook)</h1>
                <p class="text-xs sm:text-sm text-accent-100/80 max-w-xl leading-relaxed">
                    اضغط على أي إطلالة لاستكشاف القطع المكونة لها بالتفصيل مع إمكانية إضافة اللوك بالكامل للسلة.
                </p>
            </div>
            <a href="{{ route('collections.index') }}"
               class="relative z-10 px-5 py-3 min-h-[44px] rounded-xl border border-[#D9B98C]/40 bg-white/10 hover:bg-primary-600 hover:border-primary-600 text-xs font-bold text-white transition-colors inline-flex items-center justify-center shrink-0">
                تصفح المجموعات
            </a>
        </div>

        @if($lookbooks->isNotEmpty())
            <div data-fashion-grid class="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($lookbooks as $lookbook)
                    <a data-fashion-card
                       data-tilt-3d
                       data-tilt-max="6"
                       href="{{ route('lookbook.show', $lookbook->slug) }}"
                       class="card-3d card-3d-glare group bg-white border border-surface-border hover:border-primary-500 rounded-2xl shadow-sm hover:shadow-xl transition-colors flex flex-col">
                        <div class="relative aspect-[3/4]">
                            <div class="absolute inset-0 rounded-t-2xl bg-[#1C1816] overflow-hidden">
                                @if($lookbook->image_url)
                                    <img src="{{ $lookbook->image_url }}" alt="{{ $lookbook->title }}" loading="lazy"
                                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-95">
                                @endif
                                <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/85 via-transparent to-transparent"></div>
                            </div>
                            @if($lookbook->collection)
                                <span data-depth-z="24" class="absolute top-3 start-3 px-3 py-1 rounded-full bg-white/95 text-charcoal-heading text-[11px] font-bold shadow-sm z-10 pointer-events-none">
                                    {{ $lookbook->collection->name }}
                                </span>
                            @endif
                            <div data-depth-z="24" class="absolute inset-x-0 bottom-0 p-5 text-white space-y-1 z-10 pointer-events-none">
                                <h2 class="text-lg font-bold text-white">{{ $lookbook->title }}</h2>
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
