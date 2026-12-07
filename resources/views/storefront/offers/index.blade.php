@extends('layouts.storefront')
@section('title', 'عروض وتخفيضات | ' . settings('site_name', 'سَديم للأزياء'))
@section('content')
@php
    $storePhone = settings('store_phone', '01002527072');
    $storeWhatsApp = preg_replace('/[^0-9]/', '', settings('store_whatsapp', '201002527072'));
@endphp
<div class="min-h-screen bg-canvas-base py-8" dir="rtl">
    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">
        <nav class="text-xs text-charcoal-muted"><a href="{{ route('site.home') }}" class="hover:text-primary-700">الرئيسية</a> / <b class="text-charcoal-heading">العروض</b></nav>
        <section data-reveal-3d class="rounded-3xl bg-[#262220] text-white border border-[#D9B98C]/30 p-8 sm:p-12 relative overflow-hidden shadow-xl">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10"><span class="text-xs text-accent-300 tracking-widest">{{ settings('site_name', 'سَديم للأزياء') }}</span><h1 class="mt-3 text-3xl sm:text-4xl font-black text-white">تخفيضات <span class="text-accent-300">الموسم</span></h1><p class="mt-3 max-w-2xl text-sm leading-7 text-accent-100/80">اكتشف القطع المختارة بأسعار خاصة وعروض محدودة لفترة الموسم.</p><a class="inline-block mt-5 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors" href="https://wa.me/{{ $storeWhatsApp }}">تواصل عبر واتساب</a></div>
            <span class="absolute -end-4 -bottom-20 text-[190px] font-serif text-white/[.04] pointer-events-none">س</span>
        </section>
        @if($discountedProducts->isNotEmpty())
            <section><div class="flex items-end justify-between mb-5"><div><span class="text-[10px] tracking-widest text-primary-700 font-bold">اختيارات خاصة</span><h2 class="mt-1 text-2xl font-black text-charcoal-heading">قطع عليها تخفيض</h2></div></div><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">@foreach($discountedProducts as $product)<x-storefront.ui.product-card :product="$product" />@endforeach</div><div class="mt-6">{{ $discountedProducts->links() }}</div></section>
        @else
            <section class="bg-white border border-surface-border rounded-2xl p-8 sm:p-12 text-center"><h2 class="mt-3 text-xl font-black text-charcoal-heading">تابع العروض القادمة</h2><p class="mt-2 text-sm text-charcoal-muted">تواصل معنا لمعرفة أحدث التخفيضات وإصدارات الموسم الجديد.</p><a class="inline-block mt-5 px-5 py-3 rounded-xl bg-primary-600 text-white text-xs font-bold" href="tel:{{ $storePhone }}">{{ $storePhone }}</a></section>
        @endif
    </div>
</div>
@endsection
