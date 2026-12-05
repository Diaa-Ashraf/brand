@extends('layouts.admin')

@section('title', 'تعديل مجموعة موسمية')

@section('content')
<div class="max-w-5xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm flex items-center justify-between gap-4">
        <div class="min-w-0">
            <h1 class="text-xl sm:text-2xl font-bold text-charcoal-heading truncate">تعديل المجموعة: {{ $collection->name }}</h1>
            <p class="text-xs text-charcoal-muted mt-1">تحديث بيانات المجموعة وقائمة القطع المرتبطة.</p>
        </div>
        <a href="{{ route('admin.collections.index') }}" class="px-4 py-2 min-h-[36px] inline-flex items-center rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors shrink-0">
            رجوع
        </a>
    </div>

    <form data-animate="fade-up" action="{{ route('admin.collections.update', $collection->id) }}" method="POST" enctype="multipart/form-data" class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm space-y-6">
        @csrf
        @method('PUT')
        @include('admin.collections._form', ['collection' => $collection])

        <div class="flex items-center justify-end gap-3 pt-4 border-t border-surface-border">
            <a href="{{ route('admin.collections.index') }}" class="px-5 py-2.5 rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors">
                إلغاء
            </a>
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer">
                تحديث المجموعة
            </button>
        </div>
    </form>
</div>
@endsection
