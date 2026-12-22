@extends('layouts.storefront')

@section('title', 'استعادة كلمة المرور | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="bg-canvas-base min-h-[75vh] flex items-center justify-center py-12 px-4" dir="rtl">
    <div class="w-full max-w-md bg-white rounded-3xl border border-surface-border p-6 sm:p-8 shadow-sm space-y-6">
        <div class="text-center space-y-2">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200">
                أمان الحساب
            </span>
            <h1 class="text-2xl font-black text-charcoal-heading">نسيت كلمة المرور؟</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً آمناً لإعادة تعيين كلمة المرور.
            </p>
        </div>

        @if (session('status'))
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                {{ session('status') }}
            </div>
        @endif

        @if ($errors->any())
            <div class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold space-y-1">
                @foreach ($errors->all() as $error)
                    <div>{{ $error }}</div>
                @endforeach
            </div>
        @endif

        <form method="POST" action="{{ route('password.email') }}" class="space-y-4">
            @csrf
            <div>
                <label for="email" class="block text-xs font-bold text-charcoal-heading mb-1.5">
                    البريد الإلكتروني <span class="text-red-600">*</span>
                </label>
                <input id="email"
                       type="email"
                       name="email"
                       value="{{ old('email') }}"
                       required
                       autofocus
                       placeholder="name@example.com"
                       dir="ltr"
                       class="w-full px-4 py-3 text-sm rounded-xl bg-canvas-base border border-surface-border text-charcoal focus:outline-none focus:border-primary-600 focus:bg-white transition-all">
            </div>

            <button type="submit"
                    class="w-full py-3.5 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer">
                إرسال رابط استعادة كلمة المرور
            </button>
        </form>

        <div class="pt-4 border-t border-surface-border flex items-center justify-between text-xs font-bold">
            <a href="{{ route('login') }}" class="text-primary-700 hover:underline">العودة لتسجيل الدخول</a>
            <a href="{{ route('site.home') }}" class="text-charcoal-muted hover:text-charcoal-heading">العودة للمتجر</a>
        </div>
    </div>
</div>
@endsection
