@extends('layouts.admin')

@section('title', 'نتائج البحث في لوحة التحكم')

@section('content')
<div class="max-w-6xl mx-auto space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600">البحث الشامل</span>
            <h1 class="text-2xl font-bold text-charcoal-heading mt-0.5">
                نتائج البحث عن: <span class="text-primary-700">{{ $q !== '' ? $q : '—' }}</span>
            </h1>
        </div>
    </div>

    @php
        $totalCount = $results['products']->count()
            + $results['orders']->count()
            + $results['customers']->count()
            + $results['branches']->count()
            + $results['categories']->count();
    @endphp

    @if($q === '')
        <div class="bg-white rounded-2xl border border-surface-border p-10 text-center text-sm text-charcoal-muted">
            اكتب كلمة البحث في الشريط العلوي للبحث في المنتجات، الطلبات، العملاء، الفروع، والأقسام.
        </div>
    @elseif($totalCount === 0)
        <div class="bg-white rounded-2xl border border-surface-border p-10 text-center text-sm text-charcoal-muted">
            لا توجد نتائج مطابقة لكلمة البحث "{{ $q }}".
        </div>
    @else
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            @if($results['products']->isNotEmpty())
                <div class="bg-white rounded-2xl border border-surface-border p-5 space-y-3">
                    <h2 class="text-sm font-bold text-charcoal-heading">المنتجات ({{ $results['products']->count() }})</h2>
                    <div class="divide-y divide-surface-border">
                        @foreach($results['products'] as $product)
                            <a href="{{ route('admin.products.edit', $product->id) }}" class="py-2.5 flex items-center justify-between gap-3 hover:bg-canvas-subtle px-2 rounded-lg transition-colors">
                                <div>
                                    <div class="text-xs font-bold text-charcoal-heading">{{ $product->name }}</div>
                                    @if($product->sku)
                                        <div class="text-[11px] text-charcoal-muted font-mono">{{ $product->sku }}</div>
                                    @endif
                                </div>
                                <span class="text-xs font-bold text-primary-700 tabular-nums">{{ number_format((float) ($product->discount_price ?: $product->price), 2) }} ج.م</span>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endif

            @if($results['orders']->isNotEmpty())
                <div class="bg-white rounded-2xl border border-surface-border p-5 space-y-3">
                    <h2 class="text-sm font-bold text-charcoal-heading">الطلبات ({{ $results['orders']->count() }})</h2>
                    <div class="divide-y divide-surface-border">
                        @foreach($results['orders'] as $order)
                            <a href="{{ route('admin.orders.show', $order->id) }}" class="py-2.5 flex items-center justify-between gap-3 hover:bg-canvas-subtle px-2 rounded-lg transition-colors">
                                <div>
                                    <div class="text-xs font-bold text-charcoal-heading font-mono">{{ $order->public_order_id }}</div>
                                    <div class="text-[11px] text-charcoal-muted">{{ $order->customer_name }} — {{ $order->phone }}</div>
                                </div>
                                <span class="text-xs font-bold text-primary-700 tabular-nums">{{ number_format((float) $order->total_price, 2) }} ج.م</span>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endif

            @if($results['customers']->isNotEmpty())
                <div class="bg-white rounded-2xl border border-surface-border p-5 space-y-3">
                    <h2 class="text-sm font-bold text-charcoal-heading">العملاء ({{ $results['customers']->count() }})</h2>
                    <div class="divide-y divide-surface-border">
                        @foreach($results['customers'] as $customer)
                            <div class="py-2.5 flex items-center justify-between gap-3 px-2">
                                <div>
                                    <div class="text-xs font-bold text-charcoal-heading">{{ $customer->name }}</div>
                                    <div class="text-[11px] text-charcoal-muted">{{ $customer->email }} {{ $customer->phone ? '— ' . $customer->phone : '' }}</div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>
            @endif

            @if($results['branches']->isNotEmpty())
                <div class="bg-white rounded-2xl border border-surface-border p-5 space-y-3">
                    <h2 class="text-sm font-bold text-charcoal-heading">الفروع ({{ $results['branches']->count() }})</h2>
                    <div class="divide-y divide-surface-border">
                        @foreach($results['branches'] as $branch)
                            <a href="{{ route('admin.branches.edit', $branch->id) }}" class="py-2.5 flex items-center justify-between gap-3 hover:bg-canvas-subtle px-2 rounded-lg transition-colors">
                                <div>
                                    <div class="text-xs font-bold text-charcoal-heading">{{ $branch->name }}</div>
                                    <div class="text-[11px] text-charcoal-muted">{{ $branch->address }}</div>
                                </div>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endif

            @if($results['categories']->isNotEmpty())
                <div class="bg-white rounded-2xl border border-surface-border p-5 space-y-3">
                    <h2 class="text-sm font-bold text-charcoal-heading">الأقسام ({{ $results['categories']->count() }})</h2>
                    <div class="divide-y divide-surface-border">
                        @foreach($results['categories'] as $category)
                            <a href="{{ route('admin.categories.edit', $category->id) }}" class="py-2.5 flex items-center justify-between gap-3 hover:bg-canvas-subtle px-2 rounded-lg transition-colors">
                                <div class="text-xs font-bold text-charcoal-heading">{{ $category->name }}</div>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endif
        </div>
    @endif
</div>
@endsection
