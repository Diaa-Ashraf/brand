@extends('storefront.account.layout')

@section('title', 'طلبات الاستبدال والاسترجاع | ' . settings('site_name', 'سَديم للأزياء'))
@section('page_title', 'الاستبدال والاسترجاع')

@section('account_content')
<div class="space-y-6">
    <div data-animate="fade-up" class="bg-white rounded-3xl p-6 sm:p-7 border border-surface-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h1 class="text-base sm:text-lg font-bold text-charcoal-heading">طلبات الاستبدال والاسترجاع</h1>
            <p class="text-xs text-charcoal-muted mt-1">متابعة حالة طلبات تبديل المقاس أو الاسترجاع خلال 14 يوماً من الاستلام.</p>
        </div>
        <a href="{{ route('account.orders', ['status' => 'delivered']) }}"
           class="px-4 py-2 min-h-[38px] inline-flex items-center justify-center rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors shrink-0">
            تقديم طلب جديد
        </a>
    </div>

    <div class="space-y-4">
        @forelse($returnRequests as $ret)
            <a data-animate="stagger"
               href="{{ route('account.returns.show', $ret->id) }}"
               class="block bg-white rounded-2xl p-5 border border-surface-border hover:border-primary-400 shadow-sm transition-all">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="space-y-1">
                        <div class="flex items-center flex-wrap gap-2">
                            <span dir="ltr" class="font-mono text-sm font-bold text-charcoal-heading">{{ $ret->request_number }}</span>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold {{ $ret->status->badgeClass() }}">
                                {{ $ret->status->label() }}
                            </span>
                        </div>
                        <div class="text-xs text-charcoal-muted">
                            {{ $ret->type->label() }} • طلب <span dir="ltr" class="font-mono">#{{ $ret->order?->public_order_id ?? $ret->order?->order_number }}</span> •
                            <span class="tabular-nums">{{ $ret->items_count }}</span> قطعة
                        </div>
                    </div>

                    <div class="sm:text-end shrink-0">
                        @if((float) $ret->refund_amount > 0)
                            <div class="text-sm font-bold text-primary-700 tabular-nums">{{ number_format((float) $ret->refund_amount, 2) }} ج.م</div>
                        @endif
                        <div class="text-[11px] text-charcoal-muted tabular-nums">{{ $ret->created_at->format('Y-m-d') }}</div>
                    </div>
                </div>
            </a>
        @empty
            <div class="bg-white rounded-3xl p-10 border border-surface-border text-center space-y-3">
                <h2 class="text-sm font-bold text-charcoal-heading">لا توجد طلبات استبدال أو استرجاع حتى الآن</h2>
                <p class="text-xs text-charcoal-muted">يمكنك طلب استبدال المقاس أو إرجاع أي قطعة من صفحة تفاصيل الطلبات المُسلّمة.</p>
                <a href="{{ route('account.orders') }}" class="inline-flex items-center px-5 py-2.5 min-h-[40px] rounded-xl bg-charcoal-heading text-white text-xs font-bold">
                    استعراض طلباتي
                </a>
            </div>
        @endforelse
    </div>

    @if($returnRequests->hasPages())
        <div>{{ $returnRequests->links() }}</div>
    @endif
</div>
@endsection
