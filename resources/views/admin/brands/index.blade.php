@extends('layouts.admin')

@section('title', 'العلامات التجارية')

@section('content')
<div class="max-w-7xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600 tracking-wider">سجل البراندات</span>
            <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading mt-1">العلامات التجارية</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted mt-1">إدارة البراندات والشعارات والروابط الخاصة بمتجر الملابس.</p>
        </div>

        <a href="{{ route('admin.brands.create') }}"
           class="px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors inline-flex items-center gap-2 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            <span>إضافة علامة تجارية</span>
        </a>
    </div>

    <div class="bg-white border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm">
        <form action="{{ route('admin.brands.index') }}" method="GET" class="flex flex-col sm:flex-row gap-3">
            <input type="text" name="search" value="{{ $search }}" placeholder="ابحث باسم البراند..."
                   class="flex-1 px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading placeholder-charcoal-light focus:outline-none focus:border-primary-600">
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer">
                بحث
            </button>
            @if($search !== '')
                <a href="{{ route('admin.brands.index') }}" class="px-4 py-2.5 rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold transition-colors text-center">
                    إعادة تعيين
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
                        <th class="py-3.5 px-4 text-start font-bold">الشعار</th>
                        <th class="py-3.5 px-5 text-start font-bold">البراند</th>
                        <th class="py-3.5 px-4 text-start font-bold">الترتيب</th>
                        <th class="py-3.5 px-4 text-center font-bold">الحالة</th>
                        <th class="py-3.5 px-5 text-end font-bold">إجراءات</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border">
                    @forelse($brands as $brand)
                        <tr data-animate="stagger" class="hover:bg-canvas-base/60 transition-colors">
                            <td class="py-3.5 px-5 font-bold text-charcoal-muted tabular-nums">{{ $loop->iteration }}</td>
                            <td class="py-3.5 px-4">
                                <div class="w-12 h-12 rounded-xl bg-canvas-base border border-surface-border p-1 flex items-center justify-center overflow-hidden">
                                    @if($brand->image_url)
                                        <img src="{{ $brand->image_url }}" alt="{{ $brand->name }}" class="w-full h-full object-contain rounded-lg">
                                    @else
                                        <span class="font-black text-primary-600 text-sm">{{ mb_substr($brand->name, 0, 1) }}</span>
                                    @endif
                                </div>
                            </td>
                            <td class="py-3.5 px-5">
                                <span class="font-bold text-charcoal-heading block">{{ $brand->name }}</span>
                                <span class="text-[11px] text-charcoal-muted" dir="ltr">{{ $brand->slug }}</span>
                            </td>
                            <td class="py-3.5 px-4 font-bold text-charcoal tabular-nums">{{ $brand->sort_order }}</td>
                            <td class="py-3.5 px-4 text-center">
                                @if($brand->is_active)
                                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-secondary-50 text-secondary-700 border border-secondary-200">مفعل</span>
                                @else
                                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-canvas-subtle text-charcoal-muted border border-surface-border">معطل</span>
                                @endif
                            </td>
                            <td class="py-3.5 px-5 text-end">
                                <div class="inline-flex items-center gap-2">
                                    <a href="{{ route('admin.brands.edit', $brand->id) }}"
                                       class="px-3.5 py-2 rounded-lg bg-accent-100 hover:bg-accent-200 text-charcoal-heading text-xs font-bold transition-colors inline-flex items-center">
                                        تعديل
                                    </a>
                                    <form action="{{ route('admin.brands.destroy', $brand->id) }}" method="POST" data-confirm-message="هل تريد حذف العلامة التجارية «{{ $brand->name }}»؟">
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
                            <td colspan="6" class="py-12 text-center text-charcoal-muted">لا توجد علامات تجارية مسجلة.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($brands->hasPages())
            <div class="p-4 border-t border-surface-border">
                {{ $brands->withQueryString()->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
