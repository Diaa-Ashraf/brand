@extends('layouts.storefront')

@section('title', $collection->name . ' | المجموعات الموسمية | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', $collection->description ?: ('اكتشف مجموعة ' . $collection->name . ' لدى ' . settings('site_name', 'سَديم للأزياء') . '.'))

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">

        {{-- Collection Hero Banner --}}
        <div data-reveal-3d class="relative rounded-3xl bg-[#262220] text-white overflow-hidden border border-[#D9B98C]/30 shadow-xl">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
                <div class="lg:col-span-7 p-6 sm:p-10 space-y-4">
                    <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <a href="{{ route('collections.index') }}" class="text-accent-300 hover:underline">المجموعات</a>
                        @if($collection->season)
                            <span class="px-3 py-1 rounded-full bg-primary-600 text-white">{{ $collection->season }}</span>
                        @endif
                        @if($collection->section)
                            <span class="px-3 py-1 rounded-full bg-white/15 text-accent-200">{{ $collection->section->name }}</span>
                        @endif
                    </div>

                    <h1 class="text-2xl sm:text-4xl font-bold leading-tight text-white">{{ $collection->name }}</h1>

                    @if($collection->description)
                        <p class="text-xs sm:text-sm text-accent-200 max-w-xl leading-relaxed">{{ $collection->description }}</p>
                    @endif
                </div>

                @if($collection->image_url)
                    <div class="lg:col-span-5 aspect-[16/10] lg:aspect-[4/3] bg-black/20">
                        <img src="{{ $collection->image_url }}" alt="{{ $collection->name }}" class="w-full h-full object-cover">
                    </div>
                @endif
            </div>
        </div>

        {{-- Linked Lookbooks in this Collection --}}
        @if($collection->lookbooks->isNotEmpty())
            <section class="space-y-4">
                <h2 class="text-lg sm:text-xl font-bold text-charcoal-heading">إطلالات مرتبطة بالمجموعة</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    @foreach($collection->lookbooks as $lookbook)
                        <a href="{{ route('lookbook.show', $lookbook->slug) }}"
                           class="bg-white border border-surface-border hover:border-primary-500 rounded-2xl p-4 flex items-center gap-4 transition-colors">
                            @if($lookbook->image_url)
                                <img src="{{ $lookbook->image_url }}" alt="{{ $lookbook->title }}" class="w-16 h-20 rounded-xl object-cover shrink-0">
                            @endif
                            <div class="min-w-0">
                                <span class="text-[11px] font-bold text-primary-700 block">اشترِ اللوك</span>
                                <h3 class="text-sm font-bold text-charcoal-heading truncate">{{ $lookbook->title }}</h3>
                                @if($lookbook->subtitle)
                                    <p class="text-[11px] text-charcoal-muted line-clamp-1">{{ $lookbook->subtitle }}</p>
                                @endif
                            </div>
                        </a>
                    @endforeach
                </div>
            </section>
        @endif

        {{-- Collection Products --}}
        <section class="space-y-4">
            <h2 class="text-xl font-bold text-charcoal-heading">قطع المجموعة</h2>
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
                <div class="bg-white border border-surface-border rounded-2xl p-10 text-center text-xs text-charcoal-muted">
                    لا توجد قطع نشطة مضافة لهذه المجموعة حتى الآن.
                </div>
            @endif
        </section>
    </div>
</div>
@endsection
