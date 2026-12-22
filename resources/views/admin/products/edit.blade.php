@extends('layouts.admin')

@section('title', 'تعديل المنتج')

@section('content')
<div class="max-w-6xl mx-auto space-y-6">
    <div data-animate="fade-up" class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600 tracking-wider">كتالوج الأزياء</span>
            <h1 class="text-2xl font-bold text-charcoal-heading mt-0.5">تعديل المنتج: <span class="text-primary-700">{{ $product->name }}</span></h1>
        </div>
        <a href="{{ route('admin.products.index') }}"
           class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-surface-border bg-white hover:bg-canvas-subtle text-charcoal-heading text-xs font-bold transition-colors">
            <span>العودة للمنتجات</span>
        </a>
    </div>

    @if ($errors->any())
        <div class="p-4 rounded-2xl bg-primary-50 border border-primary-200 text-primary-800 text-xs font-bold">
            <div class="mb-1">يرجى مراجعة الأخطاء التالية:</div>
            <ul class="list-disc list-inside space-y-1 font-medium">
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('admin.products.update', $product->id) }}" method="POST" enctype="multipart/form-data" class="space-y-6">
        @csrf
        @method('PUT')

        @include('admin.products._form', ['product' => $product])

        <div class="flex items-center justify-end gap-3 pt-2">
            <a href="{{ route('admin.products.index') }}"
               class="px-5 py-2.5 rounded-xl border border-surface-border bg-white hover:bg-canvas-subtle text-charcoal-heading text-xs font-bold transition-colors">
                إلغاء
            </a>
            <button type="submit"
                    aria-label="حفظ التعديلات"
                    class="px-7 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                حفظ التعديلات
            </button>
        </div>
    </form>
</div>
@endsection
