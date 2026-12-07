{{-- resources/views/storefront/search.blade.php --}}
@extends('layouts.storefront')

@section('title', 'نتائج البحث عن: ' . ($queryText ?: 'كل الأزياء') . ' | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="py-8 bg-canvas-base min-h-screen" dir="rtl">
 <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">

 <!-- Breadcrumb -->
 <nav class="flex items-center gap-2 text-xs text-charcoal-muted">
 <a href="{{ route('site.home') }}" class="hover:text-primary-800 transition-colors">الرئيسية</a>
 <span>/</span>
 <span class="text-charcoal-heading font-bold">نتائج البحث</span>
 </nav>

 <!-- Dark Espresso 3D Search Header -->
 <div data-reveal-3d class="relative overflow-hidden bg-[#262220] text-white rounded-3xl p-6 sm:p-10 border border-[#D9B98C]/30 shadow-xl space-y-4 text-center">
 <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
 <div class="relative z-10 max-w-3xl mx-auto space-y-4">
 <h1 class="text-2xl sm:text-3xl font-black text-white">
 @if($queryText)
 نتائج البحث عن: <span class="text-[#D9B98C]">"{{ $queryText }}"</span>
 @else
 البحث في تشكيلة {{ settings('site_name', 'سَديم للأزياء') }}
 @endif
 </h1>

 <!-- Inline Search Form -->
 <form action="{{ route('search.index') }}" method="GET" class="relative max-w-xl mx-auto">
 <input type="text"
 name="q"
 value="{{ $queryText }}"
 placeholder="ابحث عن قميص، بنطلون، فستان، ماركة..."
 class="w-full bg-white border border-surface-border focus:border-primary-600 rounded-full py-3 ps-12 pe-4 text-xs sm:text-sm text-charcoal outline-none">
 <button type="submit" class="absolute start-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted hover:text-primary-700 cursor-pointer" aria-label="بحث">
 <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
 </svg>
 </button>
 </form>

 <p class="text-xs text-[#EFE7DA]/80">
 تم العثور على <strong class="text-[#D9B98C]">{{ $products->total() }}</strong> منتج
 </p>
 </div>
 </div>

 <!-- Results Grid -->
 @if($products->isNotEmpty())
 <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
 @foreach($products as $product)
 <x-storefront.ui.product-card :product="$product" />
 @endforeach
 </div>

 @if($products->hasPages())
 <div class="pt-6">
 {{ $products->links() }}
 </div>
 @endif
 @else
 <div class="bg-white rounded-3xl p-12 border border-surface-border text-center space-y-3 shadow-sm max-w-md mx-auto">
 <div class="w-12 h-12 rounded-2xl bg-canvas-subtle text-primary-700 flex items-center justify-center mx-auto">
 <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
 </div>
 <h3 class="text-base font-bold text-charcoal-heading">لم نجد أي نتائج مطابقة لبحثك</h3>
 <p class="text-xs text-charcoal-muted leading-relaxed">
 تأكد من كتابة الكلمات بشكل صحيح، أو تصفح الأقسام الرئيسية مباشرة.
 </p>
 <div class="pt-2">
 <a href="{{ route('site.products') }}" class="inline-block px-5 py-2.5 rounded-xl bg-primary-800 text-white font-bold text-xs">
 تصفح كل المنتجات
 </a>
 </div>
 </div>
 @endif

 </div>
</div>
@endsection
