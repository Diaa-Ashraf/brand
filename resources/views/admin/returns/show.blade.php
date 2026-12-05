@extends('layouts.admin')

@section('title', 'مراجعة طلب ' . $returnRequest->request_number)

@section('content')
<div class="max-w-5xl mx-auto space-y-6">
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
            <div class="flex items-center flex-wrap gap-2">
                <h1 dir="ltr" class="font-mono text-xl font-bold text-charcoal-heading">{{ $returnRequest->request_number }}</h1>
                <span class="px-3 py-1 rounded-full text-xs font-bold {{ $returnRequest->status->badgeClass() }}">
                    {{ $returnRequest->status->label() }}
                </span>
            </div>
            <p class="text-xs text-charcoal-muted">
                العميل: {{ $returnRequest->user?->name }} (<span dir="ltr">{{ $returnRequest->user?->phone }}</span>) •
                الطلب الأصلي: <span dir="ltr" class="font-mono">{{ $returnRequest->order?->public_order_id ?? $returnRequest->order?->order_number }}</span>
            </p>
        </div>

        <a href="{{ route('admin.returns.index') }}"
           class="px-4 py-2 min-h-[36px] inline-flex items-center rounded-xl bg-canvas-subtle hover:bg-canvas-dark text-charcoal-heading text-xs font-bold shrink-0">
            رجوع
        </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="md:col-span-2 bg-white border border-surface-border rounded-2xl p-6 shadow-sm space-y-5">
            <div class="space-y-1">
                <span class="text-xs font-bold text-charcoal-muted">نوع الطلب وسببه</span>
                <div class="text-sm font-bold text-charcoal-heading">{{ $returnRequest->type->label() }}</div>
                <p class="text-xs text-charcoal leading-relaxed bg-canvas-base p-4 rounded-xl border border-surface-border">
                    {{ $returnRequest->reason }}
                </p>
            </div>

            <div class="space-y-3">
                <h2 class="text-sm font-bold text-charcoal-heading">القطع المطلوبة</h2>
                <div class="divide-y divide-surface-border border border-surface-border rounded-xl">
                    @foreach($returnRequest->items as $item)
                        <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div class="space-y-1">
                                <div class="font-bold text-charcoal-heading">{{ $item->orderItem?->product?->name ?? 'قطعة' }}</div>
                                <div class="text-charcoal-muted">
                                    المرتجع: {{ $item->orderItem?->variant_label ?? 'الأساسي' }}
                                    @if($item->exchangeVariant)
                                        ← البديل: <strong class="text-primary-700">{{ $item->exchangeVariant->display_name }}</strong>
                                        (متوفر بالمخزون: <span class="tabular-nums">{{ $item->exchangeVariant->stock_quantity }}</span>)
                                    @endif
                                </div>
                            </div>
                            <div class="font-bold text-charcoal-heading tabular-nums">الكمية: {{ $item->quantity }}</div>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>

        <div class="bg-white border border-surface-border rounded-2xl p-6 shadow-sm space-y-4">
            <h2 class="text-sm font-bold text-charcoal-heading">تحديث الحالة والمخزون</h2>

            <div class="p-3.5 rounded-xl bg-canvas-base border border-surface-border text-xs space-y-1">
                <div class="flex justify-between">
                    <span class="text-charcoal-muted">حالة المخزون:</span>
                    <span class="font-bold text-secondary-700">{{ $returnRequest->stock_restored ? 'تمت المزامنة' : 'لم يتم بعد' }}</span>
                </div>
                @if((float) $returnRequest->refund_amount > 0)
                    <div class="flex justify-between">
                        <span class="text-charcoal-muted">قيمة الاسترداد:</span>
                        <span class="font-bold text-primary-700 tabular-nums">{{ number_format((float) $returnRequest->refund_amount, 2) }} ج.م</span>
                    </div>
                @endif
            </div>

            <form action="{{ route('admin.returns.update', $returnRequest->id) }}" method="POST" class="space-y-4">
                @csrf
                @method('PUT')

                @if($errors->any())
                    <div class="p-3 rounded-xl bg-primary-50 border border-primary-300 text-primary-800 text-xs font-bold space-y-1">
                        @foreach($errors->all() as $err)
                            <div>{{ $err }}</div>
                        @endforeach
                    </div>
                @endif

                <div>
                    <label for="status" class="block text-xs font-bold text-charcoal-heading mb-1.5">تغيير الحالة إلى</label>
                    <select id="status" name="status" class="w-full h-10 px-3 text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                        <option value="{{ $returnRequest->status->value }}" selected>{{ $returnRequest->status->label() }} (الحالية)</option>
                        @foreach($returnRequest->status->allowedNext() as $nextStatus)
                            <option value="{{ $nextStatus->value }}">{{ $nextStatus->label() }}</option>
                        @endforeach
                    </select>
                </div>

                <div>
                    <label for="admin_notes" class="block text-xs font-bold text-charcoal-heading mb-1.5">ملاحظات الإدارة للعميل</label>
                    <textarea id="admin_notes" name="admin_notes" rows="3"
                              class="w-full p-3 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">{{ old('admin_notes', $returnRequest->admin_notes) }}</textarea>
                </div>

                <button type="submit"
                        class="w-full min-h-[42px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors cursor-pointer">
                    حفظ التحديث
                </button>
            </form>
        </div>
    </div>
</div>
@endsection
