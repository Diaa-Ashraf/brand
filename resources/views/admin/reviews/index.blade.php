@extends('layouts.admin')

@section('title', 'إدارة التقييمات')

@section('content')
<div class="max-w-6xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600">تفاعل العملاء</span>
            <h1 class="text-2xl font-bold text-charcoal-heading mt-0.5">إدارة تقييمات المنتجات</h1>
        </div>
        <form method="GET" action="{{ route('admin.reviews.index') }}" class="flex items-center gap-2">
            <input type="text"
                   name="q"
                   value="{{ $q }}"
                   placeholder="ابحث في التعليقات أو المنتجات..."
                   class="px-4 py-2 text-xs rounded-xl bg-white border border-surface-border text-charcoal focus:outline-none focus:border-primary-600">
            <button type="submit" class="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold cursor-pointer">
                بحث
            </button>
        </form>
    </div>

    <div class="bg-white rounded-2xl border border-surface-border overflow-hidden shadow-xs">
        <div class="overflow-x-auto">
            <table class="w-full text-right text-xs">
                <thead class="bg-canvas-subtle text-charcoal-muted border-b border-surface-border">
                    <tr>
                        <th class="py-3.5 px-4 font-bold">المنتج</th>
                        <th class="py-3.5 px-4 font-bold">العميل</th>
                        <th class="py-3.5 px-4 font-bold">التقييم</th>
                        <th class="py-3.5 px-4 font-bold">التعليق</th>
                        <th class="py-3.5 px-4 font-bold">التاريخ</th>
                        <th class="py-3.5 px-4 font-bold text-center">إجراء</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border">
                    @forelse($reviews as $review)
                        <tr class="hover:bg-canvas-base/60">
                            <td class="py-3.5 px-4 font-bold text-charcoal-heading">
                                @if($review->product)
                                    <a href="{{ route('admin.products.edit', $review->product->id) }}" class="hover:text-primary-700">
                                        {{ $review->product->name }}
                                    </a>
                                @else
                                    <span class="text-charcoal-muted">منتج محذوف</span>
                                @endif
                            </td>
                            <td class="py-3.5 px-4 text-charcoal">{{ $review->user?->name ?? 'عميل' }}</td>
                            <td class="py-3.5 px-4 font-bold text-amber-600 tabular-nums">{{ $review->rating }} / 5</td>
                            <td class="py-3.5 px-4 text-charcoal max-w-md">{{ $review->comment ?: '—' }}</td>
                            <td class="py-3.5 px-4 text-charcoal-muted tabular-nums">{{ $review->created_at?->format('Y-m-d') }}</td>
                            <td class="py-3.5 px-4 text-center">
                                <form action="{{ route('admin.reviews.destroy', $review->id) }}" method="POST" data-confirm data-confirm-message="هل تريد حذف هذا التقييم نهائياً؟">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 font-bold transition-colors cursor-pointer">
                                        حذف
                                    </button>
                                </form>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="py-10 text-center text-charcoal-muted">لا توجد تقييمات حالياً.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($reviews->hasPages())
            <div class="p-4 border-t border-surface-border">
                {{ $reviews->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
