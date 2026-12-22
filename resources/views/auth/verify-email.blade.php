@extends('layouts.storefront')

@section('title', 'تأكيد البريد الإلكتروني | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="bg-canvas-base min-h-[75vh] flex items-center justify-center py-12 px-4" dir="rtl">
    <div class="w-full max-w-md bg-white rounded-3xl border border-surface-border p-6 sm:p-8 shadow-sm space-y-6">
        <div class="text-center space-y-2">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200">
                تفعيل الحساب
            </span>
            <h1 class="text-2xl font-black text-charcoal-heading">تأكيد البريد الإلكتروني</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                شكراً لتسجيلك في {{ settings('site_name', 'سَديم للأزياء') }}! يرجى تأكيد بريدك الإلكتروني عبر الضغط على الرابط الذي أرسلناه لك. إذا لم يصلك الرابط، يمكنك طلب إرسال رابط جديد.
            </p>
        </div>

        @if (session('status') == 'verification-link-sent')
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                تم إرسال رابط تحقق جديد إلى بريدك الإلكتروني المسجل.
            </div>
        @endif

        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <form method="POST" action="{{ route('verification.send') }}" class="w-full sm:w-auto">
                @csrf
                <button type="submit"
                        class="w-full sm:w-auto py-3 px-5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer">
                    إعادة إرسال رابط التأكيد
                </button>
            </form>

            <form method="POST" action="{{ route('logout') }}">
                @csrf
                <button type="submit"
                        class="py-2.5 px-4 rounded-xl border border-surface-border text-xs font-bold text-charcoal-muted hover:text-charcoal-heading transition-colors cursor-pointer">
                    تسجيل الخروج
                </button>
            </form>
        </div>
    </div>
</div>
@endsection
