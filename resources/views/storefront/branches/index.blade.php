@extends('layouts.storefront')
@section('title', 'فروعنا وموقعنا | ' . settings('site_name', 'سَديم للأزياء'))
@section('content')
<div class="min-h-screen bg-canvas-base py-10" dir="rtl">
    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">
        <nav class="text-xs text-charcoal-muted"><a href="{{ route('site.home') }}" class="hover:text-primary-700">الرئيسية</a> / <b class="text-charcoal-heading">فروعنا</b></nav>
        <section data-reveal-3d class="relative overflow-hidden bg-[#262220] text-white border border-[#D9B98C]/30 p-8 sm:p-12 rounded-3xl shadow-xl">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10">
                <span class="text-xs text-accent-300 tracking-widest">زورونا</span>
                <h1 class="mt-3 text-3xl sm:text-4xl font-black text-white">فروع {{ settings('site_name', 'سَديم للأزياء') }}</h1>
                <p class="mt-4 max-w-2xl text-sm leading-7 text-accent-100/80">يسعدنا استقبالكم في معارضنا لاختيار المقاسات ومعاينة أحدث التشكيلات والاستفسار عن التوفر.</p>
            </div>
        </section>
        <div class="scene-3d grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            @forelse($branches as $branch)
                <article data-tilt-3d data-tilt-max="5" class="card-3d card-3d-glare bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-sm hover:shadow-xl transition-colors">
                    <span class="text-xs text-primary-700 font-bold">{{ settings('site_name', 'سَديم للأزياء') }}</span>
                    <h2 class="mt-2 text-xl font-black text-charcoal-heading">{{ $branch->name }}</h2>
                    <p class="mt-4 text-sm text-charcoal-muted">{{ $branch->address }}</p>
                    @if($branch->phone)<a class="mt-3 inline-block font-bold text-primary-800" href="tel:{{ $branch->phone }}" dir="ltr">{{ $branch->phone }}</a>@endif
                    <div class="mt-6 flex flex-wrap gap-3">
                        @if($branch->google_maps_url)<a href="{{ $branch->google_maps_url }}" target="_blank" rel="noopener" class="px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-lg bg-canvas-subtle text-primary-800 border border-surface-border text-xs font-bold hover:bg-surface-border/40 transition-colors">افتح الموقع على الخريطة</a>@endif
                        <a href="https://wa.me/{{ preg_replace('/[^0-9]/', '', $branch->whatsapp ?: '201002527072') }}" class="px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">تواصل واتساب</a>
                    </div>
                </article>
            @empty
                <article data-tilt-3d data-tilt-max="5" class="card-3d card-3d-glare bg-white rounded-2xl border border-surface-border p-6 sm:p-8 shadow-sm hover:shadow-xl transition-colors">
                    <span class="text-xs text-primary-700 font-bold">{{ settings('site_name', 'سَديم للأزياء') }}</span>
                    <h2 class="mt-2 text-xl font-black text-charcoal-heading">المعرض الرئيسي - حدائق الأهرام</h2>
                    <p class="mt-4 text-sm text-charcoal-muted">{{ settings('address', '٢٢ع حدائق الأهرام، الجيزة') }}</p>
                    <a class="mt-3 inline-block font-bold text-primary-800" href="tel:01002527072" dir="ltr">010 0252 7072</a>
                    <div class="mt-6 flex flex-wrap gap-3">
                        <a href="https://maps.app.goo.gl/AL2gbPB3KYh7Y2VFA?g_st=iwb" target="_blank" rel="noopener" class="px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-lg bg-canvas-subtle text-primary-800 border border-surface-border text-xs font-bold hover:bg-surface-border/40 transition-colors">افتح الموقع على الخريطة</a>
                        <a href="https://wa.me/201002527072" class="px-4 py-2.5 min-h-[44px] inline-flex items-center rounded-lg bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">تواصل واتساب</a>
                    </div>
                </article>
            @endforelse
        </div>
        <div class="bg-canvas-subtle border border-surface-border rounded-xl p-5 text-sm text-charcoal-muted">للاستفسار عن التوصيل والشحن لجميع المحافظات، يرجى التواصل معنا للتأكد من التغطية ومواعيد التسليم.</div>
    </div>
</div>
@endsection
