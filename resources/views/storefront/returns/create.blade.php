@extends('storefront.account.layout')

@section('title', 'تقديم طلب استرجاع أو استبدال | ' . ($order->public_order_id ?? $order->order_number))
@section('page_title', 'طلب استرجاع أو استبدال')

@section('account_content')
<div class="space-y-6"
     x-data="{
        requestType: '{{ old('type', 'return') }}'
     }">
    <div data-animate="fade-up" class="bg-white rounded-3xl p-6 border border-surface-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <h1 class="text-base sm:text-lg font-bold text-charcoal-heading">
                تقديم طلب للطلب <span dir="ltr" class="font-mono text-primary-700">{{ $order->public_order_id ?? $order->order_number }}</span>
            </h1>
            <p class="text-xs text-charcoal-muted mt-1">حدد نوع الطلب والقطع المراد إرجاعها أو استبدال مقاسها/لونها.</p>
        </div>
        <a href="{{ route('account.orders.show', $order->id) }}"
           class="px-4 py-2 min-h-[38px] inline-flex items-center rounded-xl bg-canvas-subtle text-charcoal-heading text-xs font-bold shrink-0">
            رجوع للطلب
        </a>
    </div>

    <form action="{{ route('account.returns.store', $order->id) }}" method="POST"
          class="bg-white rounded-3xl p-6 sm:p-8 border border-surface-border shadow-sm space-y-6">
        @csrf

        @if($errors->any())
            <div class="p-4 rounded-2xl bg-primary-50 border border-primary-200 text-xs font-bold text-primary-800 space-y-1">
                @foreach($errors->all() as $error)
                    <p>{{ $error }}</p>
                @endforeach
            </div>
        @endif

        <div class="space-y-2.5">
            <label class="block text-xs font-bold text-charcoal-heading">نوع الطلب <span class="text-primary-600">*</span></label>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label class="flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-colors"
                       :class="requestType === 'return' ? 'border-primary-600 bg-primary-50/50' : 'border-surface-border bg-canvas-base'">
                    <input type="radio" name="type" value="return" x-model="requestType" class="text-primary-600">
                    <div>
                        <span class="text-xs font-bold text-charcoal-heading block">استرجاع واسترداد المبلغ</span>
                        <span class="text-[11px] text-charcoal-muted">إرجاع القطعة للمخزون واسترداد قيمتها</span>
                    </div>
                </label>

                <label class="flex items-center gap-3 p-4 rounded-2xl border cursor-pointer transition-colors"
                       :class="requestType === 'exchange' ? 'border-primary-600 bg-primary-50/50' : 'border-surface-border bg-canvas-base'">
                    <input type="radio" name="type" value="exchange" x-model="requestType" class="text-primary-600">
                    <div>
                        <span class="text-xs font-bold text-charcoal-heading block">استبدال مقاس أو لون</span>
                        <span class="text-[11px] text-charcoal-muted">تبديل القطعة بمقاس أو لون آخر متوفر</span>
                    </div>
                </label>
            </div>
        </div>

        <div class="space-y-3">
            <label class="block text-xs font-bold text-charcoal-heading">اختر القطع والكمية <span class="text-primary-600">*</span></label>

            <div class="divide-y divide-surface-border border border-surface-border rounded-2xl overflow-hidden">
                @foreach($order->orderItems as $idx => $item)
                    @php
                        $product = $item->product;
                        $variants = $product?->variants ?? collect();
                    @endphp
                    <div class="p-4 bg-white space-y-3">
                        <input type="hidden" name="items[{{ $idx }}][order_item_id]" value="{{ $item->id }}">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div class="space-y-1">
                                <div class="text-sm font-bold text-charcoal-heading">{{ $product?->name ?? 'قطعة أزياء' }}</div>
                                @if($item->variant_label)
                                    <span class="inline-block px-2 py-0.5 rounded bg-canvas-subtle text-[11px] font-bold text-charcoal">{{ $item->variant_label }}</span>
                                @endif
                                <div class="text-[11px] text-charcoal-muted tabular-nums">
                                    الكمية بالطلب: {{ $item->quantity }} • السعر: {{ number_format((float) $item->price, 2) }} ج.م
                                </div>
                            </div>

                            <div class="flex items-center gap-3 shrink-0">
                                <label class="text-xs font-bold text-charcoal-muted">الكمية المراد إرجاعها:</label>
                                <select name="items[{{ $idx }}][quantity]"
                                        class="h-10 px-3 text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums">
                                    <option value="0">0 (غير محدد)</option>
                                    @for($q = 1; $q <= $item->quantity; $q++)
                                        <option value="{{ $q }}" @selected((int) old("items.{$idx}.quantity", $idx === 0 ? 1 : 0) === $q)>{{ $q }}</option>
                                    @endfor
                                </select>
                            </div>
                        </div>

                        <div x-show="requestType === 'exchange'" x-cloak class="pt-2 border-t border-surface-border/60">
                            <label class="block text-[11px] font-bold text-charcoal-muted mb-1.5">المقاس واللون البديل المطلوب:</label>
                            <select name="items[{{ $idx }}][exchange_variant_id]"
                                    class="w-full h-10 px-3 text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                                <option value="">اختر البديل المتاح...</option>
                                @foreach($variants as $v)
                                    @if((int) $v->id !== (int) $item->variant_id)
                                        <option value="{{ $v->id }}"
                                                @disabled((int) $v->stock_quantity <= 0)
                                                @selected((int) old("items.{$idx}.exchange_variant_id") === $v->id)>
                                            {{ implode(' / ', array_filter([$v->color?->name, $v->size?->name])) ?: $v->sku }} (متوفر: {{ $v->stock_quantity }})
                                        </option>
                                    @endif
                                @endforeach
                            </select>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>

        <div>
            <label for="reason" class="block text-xs font-bold text-charcoal-heading mb-2">سبب الاسترجاع أو الاستبدال <span class="text-primary-600">*</span></label>
            <textarea id="reason" name="reason" rows="3" required placeholder="مثال: المقاس أصغر من المتوقع، أرغب في مقاس أكبر..."
                      class="w-full p-3.5 text-xs bg-canvas-base border border-surface-border rounded-2xl text-charcoal-heading focus:outline-none focus:border-primary-600">{{ old('reason') }}</textarea>
        </div>

        <div class="flex justify-end">
            <button type="submit"
                    class="px-7 py-3 min-h-[44px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer">
                إرسال الطلب للمراجعة
            </button>
        </div>
    </form>
</div>
@endsection
