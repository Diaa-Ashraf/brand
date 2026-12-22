@extends('layouts.storefront')

@section('title', 'الصفحة غير موجودة (404) | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="bg-canvas-base min-h-[75vh] flex items-center justify-center py-12 px-4" dir="rtl">
    <div class="max-w-lg w-full bg-white rounded-3xl border border-surface-border p-8 sm:p-12 text-center space-y-5 shadow-sm">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-50 text-primary-700 font-black text-3xl tabular-nums border border-primary-200">
            404
        </div>
        <h1 class="text-xl sm:text-2xl font-black text-charcoal-heading">عذراً، الصفحة المطلوبة غير موجودة</h1>
        <p class="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
            ربما تم نقل الرابط أو حذفه، أو أن العنوان الذي أدخلته غير صحيح. يمكنك العودة للرئيسية أو تصفح المتجر.
        </p>
        <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a href="{{ route('site.home') }}"
               class="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors">
                العودة للرئيسية
            </a>
            <a href="{{ route('shop') }}"
               class="px-6 py-3 rounded-xl border border-surface-border bg-canvas-subtle hover:bg-white text-charcoal-heading text-xs font-bold transition-colors">
                تصفح المتجر
            </a>
        </div>
    </div>
</div>
@endsection
