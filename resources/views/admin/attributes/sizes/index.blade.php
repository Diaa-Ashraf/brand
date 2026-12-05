@extends('layouts.admin')

@section('title', 'المقاسات')

@section('content')
<div class="max-w-7xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600 tracking-wider">خصائص المنتجات</span>
            <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading mt-1">إدارة المقاسات</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted mt-1">مقاسات الملابس والأحذية والأطفال مرتبة للعرض في صفحة المنتج والفلاتر.</p>
        </div>

        <a href="{{ route('admin.sizes.create') }}"
           class="px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors inline-flex items-center gap-2 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            <span>إضافة مقاس جديد</span>
        </a>
    </div>

    <div class="bg-white border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm">
        <form action="{{ route('admin.sizes.index') }}" method="GET" class="flex flex-col sm:flex-row gap-3">
            <select name="type" class="flex-1 px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
                <option value="">كل الأنواع</option>
                @foreach($sizeTypes as $sizeType)
                    <option value="{{ $sizeType->value }}" @selected($type === $sizeType->value)>{{ $sizeType->label() }}</option>
                @endforeach
            </select>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer">
                تصفية
            </button>
            @if($type !== '')
                <a href="{{ route('admin.sizes.index') }}" class="px-4 py-2.5 rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors text-center">
                    الكل
                </a>
            @endif
        </form>
    </div>

    <div class="bg-white border border-surface-border rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-start text-sm">
                <thead class="bg-canvas-base text-charcoal-muted text-[11px] border-b border-surface-border">
                    <tr>
                        <th class="py-3.5 px-5 text-start font-bold">#</th>
                        <th class="py-3.5 px-5 text-start font-bold">المقاس</th>
                        <th class="py-3.5 px-4 text-start font-bold">النوع</th>
                        <th class="py-3.5 px-4 text-start font-bold">الترتيب</th>
                        <th class="py-3.5 px-4 text-center font-bold">الحالة</th>
                        <th class="py-3.5 px-5 text-end font-bold">إجراءات</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border">
                    @forelse($sizes as $size)
                        <tr data-animate="stagger" class="hover:bg-canvas-base/60 transition-colors">
                            <td class="py-3.5 px-5 font-bold text-charcoal-muted tabular-nums">{{ $loop->iteration }}</td>
                            <td class="py-3.5 px-5 font-black text-charcoal-heading">{{ $size->name }}</td>
                            <td class="py-3.5 px-4 text-charcoal">{{ $size->type->label() }}</td>
                            <td class="py-3.5 px-4 font-bold text-charcoal tabular-nums">{{ $size->sort_order }}</td>
                            <td class="py-3.5 px-4 text-center">
                                @if($size->is_active)
                                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-secondary-50 text-secondary-700 border border-secondary-200">مفعل</span>
                                @else
                                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-canvas-subtle text-charcoal-muted border border-surface-border">معطل</span>
                                @endif
                            </td>
                            <td class="py-3.5 px-5 text-end">
                                <div class="inline-flex items-center gap-2">
                                    <a href="{{ route('admin.sizes.edit', $size->id) }}"
                                       class="px-3.5 py-2 rounded-lg bg-accent-100 hover:bg-accent-200 text-charcoal-heading text-xs font-bold transition-colors inline-flex items-center">
                                        تعديل
                                    </a>
                                    <form action="{{ route('admin.sizes.destroy', $size->id) }}" method="POST" data-confirm-message="هل تريد حذف المقاس «{{ $size->name }}»؟">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="px-3.5 py-2 rounded-lg bg-primary-50 hover:bg-primary-100 text-primary-700 text-xs font-bold transition-colors cursor-pointer">
                                            حذف
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="py-12 text-center text-charcoal-muted">لا توجد مقاسات مسجلة.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($sizes->hasPages())
            <div class="p-4 border-t border-surface-border">
                {{ $sizes->withQueryString()->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
