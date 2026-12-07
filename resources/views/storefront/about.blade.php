@extends('layouts.storefront')

@section('title', 'عن ' . settings('site_name', 'سَديم للأزياء'))
@section('content')
<div class="min-h-screen bg-canvas-base py-8" dir="rtl">
    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">
        <nav class="text-xs text-charcoal-muted"><a href="{{ route('site.home') }}" class="hover:text-primary-700">الرئيسية</a> / <b class="text-charcoal-heading">من نحن</b></nav>
        <section data-reveal-3d class="relative overflow-hidden rounded-3xl bg-[#262220] text-white border border-[#D9B98C]/30 p-8 sm:p-14 shadow-xl">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10">
                <span class="text-xs tracking-widest text-accent-300">{{ settings('site_name', 'سَديم للأزياء') }}</span>
                <h1 class="max-w-3xl mt-5 text-3xl sm:text-5xl leading-tight font-black text-white">أناقة كل يوم، بخامات مصرية <span class="text-accent-300">مصممة لتدوم.</span></h1>
                <p class="max-w-2xl mt-5 text-sm leading-8 text-accent-100/80">نوفر تشكيلات مختارة من الأزياء الرجالي والحريمي والأطفال من الكتان والقطن الفاخر بمقاسات متنوعة وتجربة استبدال مريحة.</p>
                <div class="mt-7 flex flex-wrap gap-3"><a href="{{ route('site.products') }}" class="px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">تصفح الأزياء</a><a href="{{ route('contact.index') }}" class="px-5 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-xs font-bold transition-colors">تواصل معنا</a></div>
            </div>
            <span class="absolute -end-10 -bottom-20 text-[190px] font-serif text-white/[.04] pointer-events-none">س</span>
        </section>
        <div class="scene-3d grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            @foreach(['أزياء رجالي وكاجوال عملي','فساتين وبلوزات حريمي أنيقة','تشكيلة أطفال مريحة وعملية','أدلة مقاسات دقيقة واستبدال سهل'] as $item)
                <div data-tilt-3d data-tilt-max="5" class="card-3d card-3d-glare bg-white border border-surface-border rounded-2xl p-5 shadow-sm hover:shadow-xl transition-colors"><span class="text-primary-700 font-black">•</span><p class="mt-3 text-sm font-bold text-charcoal-heading">{{ $item }}</p></div>
            @endforeach
        </div>
        <section class="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl border border-surface-border p-7 sm:p-10">
            <div><span class="text-[10px] tracking-widest text-primary-700 font-bold">عناية بالتفاصيل</span><h2 class="mt-2 text-2xl font-black text-charcoal-heading">قصّات متقنة تناسب ذوقك.</h2></div>
            <p class="text-sm leading-8 text-charcoal-muted">نهتم باختيار الأقمشة الطبيعية وتوفير مقاسات واضحة مع دليل قياس لكل قسم، وخدمة عملاء سريعة للاستبدال والاسترجاع خلال 14 يوماً.</p>
        </section>
        <section class="bg-canvas-subtle border border-surface-border rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row justify-between gap-5 items-start md:items-center">
            <div><h2 class="text-xl font-black text-charcoal-heading">زورونا في المعرض الرئيسي</h2><p class="mt-2 text-sm text-charcoal-muted">{{ settings('address', '٢٢ع حدائق الأهرام، الجيزة') }}</p></div>
            <a href="tel:{{ settings('store_phone', '01002527072') }}" class="text-lg font-black text-primary-800" dir="ltr">{{ settings('store_phone', '01002527072') }}</a>
        </section>
    </div>
</div>
@endsection
