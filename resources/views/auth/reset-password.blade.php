@extends('layouts.storefront')

@section('title', 'إعادة تعيين كلمة المرور | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
<div class="bg-canvas-base min-h-[75vh] flex items-center justify-center py-12 px-4" dir="rtl">
    <div class="w-full max-w-md bg-white rounded-3xl border border-surface-border p-6 sm:p-8 shadow-sm space-y-6">
        <div class="text-center space-y-2">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-700 border border-primary-200">
                تحديث كلمة المرور
            </span>
            <h1 class="text-2xl font-black text-charcoal-heading">إعادة تعيين كلمة المرور</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted">أدخل كلمة المرور الجديدة لحسابك.</p>
        </div>

        @if ($errors->any())
            <div class="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold space-y-1">
                @foreach ($errors->all() as $error)
                    <div>{{ $error }}</div>
                @endforeach
            </div>
        @endif

        <form method="POST" action="{{ route('password.store') }}" class="space-y-4">
            @csrf
            <input type="hidden" name="token" value="{{ $request->route('token') }}">

            <div>
                <label for="email" class="block text-xs font-bold text-charcoal-heading mb-1.5">البريد الإلكتروني</label>
                <input id="email" type="email" name="email" value="{{ old('email', $request->email) }}" required autofocus dir="ltr"
                       class="w-full px-4 py-3 text-sm rounded-xl bg-canvas-base border border-surface-border text-charcoal focus:outline-none focus:border-primary-600 focus:bg-white">
            </div>

            <div>
                <label for="password" class="block text-xs font-bold text-charcoal-heading mb-1.5">كلمة المرور الجديدة</label>
                <input id="password" type="password" name="password" required dir="ltr"
                       class="w-full px-4 py-3 text-sm rounded-xl bg-canvas-base border border-surface-border text-charcoal focus:outline-none focus:border-primary-600 focus:bg-white">
            </div>

            <div>
                <label for="password_confirmation" class="block text-xs font-bold text-charcoal-heading mb-1.5">تأكيد كلمة المرور</label>
                <input id="password_confirmation" type="password" name="password_confirmation" required dir="ltr"
                       class="w-full px-4 py-3 text-sm rounded-xl bg-canvas-base border border-surface-border text-charcoal focus:outline-none focus:border-primary-600 focus:bg-white">
            </div>

            <button type="submit"
                    class="w-full py-3.5 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer">
                حفظ كلمة المرور الجديدة
            </button>
        </form>
    </div>
</div>
@endsection
