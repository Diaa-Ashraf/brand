@extends('layouts.admin')

@section('title', 'إضافة إطلالة جديدة')

@section('content')
<div class="max-w-6xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm flex items-center justify-between gap-4">
        <div>
            <h1 class="text-xl sm:text-2xl font-bold text-charcoal-heading">إضافة إطلالة للوك بوك</h1>
            <p class="text-xs text-charcoal-muted mt-1">أضف صورة الإطلالة وثبّت نقاط المنتجات عليها لتظهر في صفحة التسوق بالإطلالة.</p>
        </div>
        <a href="{{ route('admin.lookbooks.index') }}" class="px-4 py-2 min-h-[36px] inline-flex items-center rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors shrink-0">
            رجوع
        </a>
    </div>

    <form data-animate="fade-up" action="{{ route('admin.lookbooks.store') }}" method="POST" enctype="multipart/form-data" class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm space-y-6">
        @csrf
        @include('admin.lookbooks._form', ['lookbook' => null])

        <div class="flex items-center justify-end gap-3 pt-4 border-t border-surface-border">
            <a href="{{ route('admin.lookbooks.index') }}" class="px-5 py-2.5 rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors">
                إلغاء
            </a>
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer">
                حفظ الإطلالة
            </button>
        </div>
    </form>
</div>
@endsection
