@extends('layouts.storefront')

@section('title', 'الأسئلة الشائعة | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <nav class="flex items-center gap-2 text-xs font-medium text-charcoal-muted" aria-label="Breadcrumb">
            <a href="{{ route('site.home') }}" class="hover:text-primary-700 transition-colors">الرئيسية</a>
            <span>/</span>
            <span class="text-charcoal-heading font-bold">الأسئلة الشائعة</span>
        </nav>

        <div class="bg-white rounded-3xl border border-surface-border p-6 sm:p-10 shadow-sm space-y-6">
            <div class="border-b border-surface-border pb-5 space-y-2">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200">
                    مركز المساعدة
                </span>
                <h1 class="text-2xl sm:text-3xl font-black text-charcoal-heading">الأسئلة الشائعة</h1>
                <p class="text-xs sm:text-sm text-charcoal-muted">إجابات سريعة لأكثر الاستفسارات شيوعاً حول الطلبات، المقاسات، والشحن.</p>
            </div>

            <div class="space-y-4 text-xs sm:text-sm">
                <div class="p-4 rounded-2xl bg-canvas-subtle border border-surface-border space-y-1.5">
                    <h2 class="font-bold text-charcoal-heading">كيف أختار المقاس المناسب؟</h2>
                    <p class="text-charcoal-muted leading-relaxed">يتوفر جدول مقاسات مفصل داخل كل صفحة منتج، كما يمكنك الاعتماد على تقييمات العملاء حول دقة المقاس.</p>
                </div>
                <div class="p-4 rounded-2xl bg-canvas-subtle border border-surface-border space-y-1.5">
                    <h2 class="font-bold text-charcoal-heading">ما هي تكلفة ومدة التوصيل؟</h2>
                    <p class="text-charcoal-muted leading-relaxed">تُحسب تكلفة الشحن تلقائياً في صفحة إتمام الطلب حسب محافظتك، ويصبح الشحن مجانياً للطلبات التي تتجاوز حد الشحن المجاني المعلن.</p>
                </div>
                <div class="p-4 rounded-2xl bg-canvas-subtle border border-surface-border space-y-1.5">
                    <h2 class="font-bold text-charcoal-heading">هل يمكنني استبدال أو استرجاع الطلب؟</h2>
                    <p class="text-charcoal-muted leading-relaxed">نعم، يمكنك الاستبدال أو الاسترجاع خلال 14 يوماً من الاستلام بشرط أن تكون القطعة بحالتها الأصلية ومعها بطاقة السعر.</p>
                </div>
                <div class="p-4 rounded-2xl bg-canvas-subtle border border-surface-border space-y-1.5">
                    <h2 class="font-bold text-charcoal-heading">كيف أتابع حالة طلبي؟</h2>
                    <p class="text-charcoal-muted leading-relaxed">من خلال صفحة <a href="{{ route('orders.track') }}" class="text-primary-700 font-bold underline">تتبع الطلب</a> باستخدام رقم الطلب المرسل إليك.</p>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
