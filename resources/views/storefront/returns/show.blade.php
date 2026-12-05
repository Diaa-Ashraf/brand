@extends('storefront.account.layout')

@section('title', 'تفاصيل طلب الاسترجاع ' . $returnRequest->request_number)
@section('page_title', $returnRequest->request_number)

@section('account_content')
<div class="space-y-6">
    <div data-animate="fade-up" class="bg-white rounded-3xl p-6 border border-surface-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
            <div class="flex items-center flex-wrap gap-2">
                <h1 dir="ltr" class="font-mono text-lg font-bold text-charcoal-heading">{{ $returnRequest->request_number }}</h1>
                <span class="px-3 py-1 rounded-full text-xs font-bold {{ $returnRequest->status->badgeClass() }}">
                    {{ $returnRequest->status->label() }}
                </span>
            </div>
            <p class="text-xs text-charcoal-muted">
                {{ $returnRequest->type->label() }} • للطلب <span dir="ltr" class="font-mono">{{ $returnRequest->order?->public_order_id ?? $returnRequest->order?->order_number }}</span>
            </p>
        </div>
        <a href="{{ route('account.returns.index') }}"
           class="px-4 py-2 min-h-[38px] inline-flex items-center rounded-xl bg-canvas-subtle text-charcoal-heading text-xs font-bold shrink-0">
            كافة الطلبات
        </a>
    </div>

    <div class="bg-white rounded-3xl p-6 border border-surface-border shadow-sm space-y-5">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div class="p-4 rounded-2xl bg-canvas-base border border-surface-border space-y-1">
                <span class="text-charcoal-muted font-bold block">السبب المذكور</span>
                <p class="text-charcoal-heading leading-relaxed">{{ $returnRequest->reason }}</p>
            </div>
            <div class="p-4 rounded-2xl bg-canvas-base border border-surface-border space-y-1">
                <span class="text-charcoal-muted font-bold block">قيمة الاسترداد / ملاحظات الإدارة</span>
                @if((float) $returnRequest->refund_amount > 0)
                    <div class="text-base font-bold text-primary-700 tabular-nums">{{ number_format((float) $returnRequest->refund_amount, 2) }} ج.م</div>
                @endif
                <p class="text-charcoal-heading">{{ $returnRequest->admin_notes ?: 'بانتظار مراجعة خدمة العملاء' }}</p>
            </div>
        </div>

        <div class="divide-y divide-surface-border border border-surface-border rounded-2xl">
            @foreach($returnRequest->items as $rItem)
                <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div class="space-y-1">
                        <div class="font-bold text-charcoal-heading">{{ $rItem->orderItem?->product?->name ?? 'قطعة أزياء' }}</div>
                        <div class="text-charcoal-muted">
                            المشترى: {{ $rItem->orderItem?->variant_label ?? 'الأساسي' }}
                            @if($rItem->exchangeVariant)
                                ← البديل المطلوب: <strong class="text-primary-700">{{ $rItem->exchangeVariant->display_name }}</strong>
                            @endif
                        </div>
                    </div>
                    <div class="font-bold text-charcoal-heading tabular-nums">الكمية: {{ $rItem->quantity }}</div>
                </div>
            @endforeach
        </div>
    </div>
</div>
@endsection
