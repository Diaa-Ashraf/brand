@extends('layouts.admin')

@section('title', 'طلبات الاسترجاع والاستبدال')

@section('content')
<div class="max-w-7xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600 tracking-wider">خدمة ما بعد البيع</span>
            <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading mt-1">طلبات الاسترجاع والاستبدال</h1>
            <p class="text-xs sm:text-sm text-charcoal-muted mt-1">مراجعة طلبات العملاء والموافقة عليها ومزامنة المخزون عند استلام المرتجعات.</p>
        </div>
    </div>

    <div class="bg-white border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm">
        <form action="{{ route('admin.returns.index') }}" method="GET" class="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input type="text" name="search" value="{{ $search }}" placeholder="ابحث برقم المرتجع، رقم الطلب، أو اسم/هاتف العميل..."
                   class="sm:col-span-6 px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
            <select name="status" class="sm:col-span-4 px-4 py-2.5 text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                <option value="">كل الحالات</option>
                @foreach($statuses as $st)
                    <option value="{{ $st->value }}" @selected($status === $st->value)>{{ $st->label() }}</option>
                @endforeach
            </select>
            <button type="submit" class="sm:col-span-2 min-h-[40px] rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer">
                تصفية
            </button>
        </form>
    </div>

    <div class="bg-white border border-surface-border rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-start text-sm">
                <thead class="bg-canvas-base text-charcoal-muted text-[11px] border-b border-surface-border">
                    <tr>
                        <th class="py-3.5 px-5 text-start font-bold">رقم الطلب</th>
                        <th class="py-3.5 px-4 text-start font-bold">العميل والطلب</th>
                        <th class="py-3.5 px-4 text-start font-bold">النوع</th>
                        <th class="py-3.5 px-4 text-center font-bold">القطع</th>
                        <th class="py-3.5 px-4 text-center font-bold">الحالة</th>
                        <th class="py-3.5 px-4 text-center font-bold">المخزون</th>
                        <th class="py-3.5 px-5 text-end font-bold">إدارة</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border">
                    @forelse($returnRequests as $req)
                        <tr data-animate="stagger" class="hover:bg-canvas-base/60 transition-colors text-xs">
                            <td class="py-3.5 px-5 font-mono font-bold text-charcoal-heading" dir="ltr">{{ $req->request_number }}</td>
                            <td class="py-3.5 px-4">
                                <span class="font-bold text-charcoal-heading block">{{ $req->user?->name ?? 'عميل' }}</span>
                                <span class="text-[11px] text-charcoal-muted font-mono" dir="ltr">{{ $req->order?->public_order_id ?? $req->order?->order_number }}</span>
                            </td>
                            <td class="py-3.5 px-4 font-bold text-charcoal">{{ $req->type->label() }}</td>
                            <td class="py-3.5 px-4 text-center font-bold tabular-nums">{{ $req->items_count }}</td>
                            <td class="py-3.5 px-4 text-center">
                                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold {{ $req->status->badgeClass() }}">
                                    {{ $req->status->label() }}
                                </span>
                            </td>
                            <td class="py-3.5 px-4 text-center text-[11px] font-bold">
                                {{ $req->stock_restored ? 'تمت المزامنة' : 'بانتظار الاستلام' }}
                            </td>
                            <td class="py-3.5 px-5 text-end">
                                <a href="{{ route('admin.returns.show', $req->id) }}"
                                   class="px-3.5 py-2 min-h-[36px] inline-flex items-center justify-center rounded-lg bg-accent-100 hover:bg-accent-200 text-charcoal-heading font-bold">
                                    مراجعة
                                </a>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="py-12 text-center text-charcoal-muted">لا توجد طلبات استرجاع أو استبدال مطابقة.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($returnRequests->hasPages())
            <div class="p-4 border-t border-surface-border">
                {{ $returnRequests->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
