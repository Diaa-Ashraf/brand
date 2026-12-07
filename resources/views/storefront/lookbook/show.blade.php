@extends('layouts.storefront')

@section('title', $lookbook->title . ' | اللوك بوك | ' . settings('site_name', 'سَديم للأزياء'))
@section('meta_description', $lookbook->description ?: $lookbook->subtitle ?: ('تسوق جميع قطع إطلالة ' . $lookbook->title))

@section('content')
@php
    $pieces = $lookbook->items->filter(static fn ($item) => $item->product !== null)->values();
    $initialSelections = [];
    foreach ($pieces as $piece) {
        $prod = $piece->product;
        $activeVariants = $prod->variants->where('is_active', true)->values();
        $firstAvailable = $activeVariants->first(static fn ($v): bool => (int) $v->stock_quantity > 0) ?? $activeVariants->first();
        $initialSelections[$piece->id] = [
            'product_id' => $prod->id,
            'variant_id' => $firstAvailable?->id,
            'add_url' => route('AddToCart', $prod->id),
            'in_stock' => (bool) $prod->is_available && (int) $prod->available_stock > 0,
            'name' => $prod->name,
        ];
    }
@endphp

<div class="bg-canvas-base min-h-screen py-8 sm:py-12" dir="rtl"
     x-data="{
        activeItemId: {{ $pieces->first()?->id ?? 'null' }},
        selections: @js($initialSelections),
        addingAll: false,
        focusPiece(itemId) {
            this.activeItemId = itemId;
            const el = document.getElementById('look-piece-' + itemId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        },
        async addSingle(itemId) {
            const sel = this.selections[itemId];
            if (!sel || !sel.in_stock) return;
            await this.postAddToCart(sel);
        },
        async buyFullLook() {
            if (this.addingAll) return;
            const available = Object.values(this.selections).filter((s) => s.in_stock);
            if (available.length === 0) {
                if (typeof toastr !== 'undefined') toastr.warning('قطع هذه الإطلالة غير متوفرة حالياً.');
                return;
            }
            this.addingAll = true;
            try {
                const token = document.querySelector('meta[name=csrf-token]')?.content || '';
                const variants = {};
                for (const sel of available) {
                    variants[sel.product_id] = sel.variant_id || null;
                }
                const res = await fetch(@js(route('lookbook.add-to-cart', $lookbook->id)), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'X-CSRF-TOKEN': token,
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    body: JSON.stringify({ variants }),
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success) {
                    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: data.cart_count ?? data.count } }));
                    if (typeof toastr !== 'undefined') {
                        toastr.success(data.message || 'تم إضافة الإطلالة بالكامل إلى السلة.');
                    }
                } else if (typeof toastr !== 'undefined') {
                    toastr.error(data.message || 'تعذر إضافة الإطلالة للسلة.');
                }
            } finally {
                this.addingAll = false;
            }
        },
        async postAddToCart(sel, silent = false) {
            const token = document.querySelector('meta[name=csrf-token]')?.content || '';
            const res = await fetch(sel.add_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': token,
                    'X-Requested-With': 'XMLHttpRequest',
                },
                body: JSON.stringify({
                    quantity: 1,
                    variant_id: sel.variant_id || null,
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && (data.success !== false)) {
                window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: data.cart_count ?? data.count } }));
                if (!silent && typeof toastr !== 'undefined') {
                    toastr.success(data.message || ('تم إضافة ' + sel.name + ' إلى السلة.'));
                }
                return true;
            }
            if (!silent && typeof toastr !== 'undefined') {
                toastr.error(data.message || 'تعذر إضافة المنتج للسلة.');
            }
            return false;
        }
     }">

    <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">
        {{-- Breadcrumb & Header --}}
        <div data-reveal-3d class="relative overflow-hidden rounded-3xl bg-[#262220] text-white border border-[#D9B98C]/30 p-6 sm:p-8 shadow-xl">
            <div data-atelier-banner-3d class="block absolute inset-0 w-full h-full opacity-55 md:opacity-75 pointer-events-none z-0"></div>
            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="space-y-1.5">
                    <div class="flex items-center gap-2 text-xs text-accent-200/80">
                        <a href="{{ route('lookbook.index') }}" class="font-bold hover:text-accent-300 transition-colors">اللوك بوك</a>
                        @if($lookbook->collection)
                            <span>/</span>
                            <a href="{{ route('collections.show', $lookbook->collection->slug) }}" class="font-bold hover:text-accent-300 transition-colors">{{ $lookbook->collection->name }}</a>
                        @endif
                    </div>
                    <h1 class="text-2xl sm:text-3xl font-black text-white">{{ $lookbook->title }}</h1>
                    @if($lookbook->subtitle)
                        <p class="text-xs sm:text-sm text-accent-100/80">{{ $lookbook->subtitle }}</p>
                    @endif
                </div>

                @if($pieces->isNotEmpty())
                    <button type="button"
                            @click="buyFullLook()"
                            :disabled="addingAll"
                            class="px-6 py-3 min-h-[44px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l12 12H4L5 9z"/>
                        </svg>
                        <span x-text="addingAll ? 'جاري إضافة اللوك...' : 'اشترِ اللوك كامل'">اشترِ اللوك كامل</span>
                    </button>
                @endif
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {{-- Hotspot Image Stage --}}
            <div data-animate="fade-up" class="lg:col-span-6 lg:sticky lg:top-24 scene-3d">
                <div data-tilt-3d data-tilt-max="4" class="card-3d card-3d-glare relative aspect-[3/4] rounded-3xl bg-[#1C1816] border border-surface-border shadow-md">
                    <div class="relative w-full h-full rounded-3xl overflow-hidden">
                        @if($lookbook->image_url)
                            <img src="{{ $lookbook->image_url }}" alt="{{ $lookbook->title }}" class="w-full h-full object-cover">
                        @else
                            <div class="w-full h-full flex items-center justify-center text-xs text-accent-200 p-8 text-center">
                                {{ $lookbook->title }}
                            </div>
                        @endif

                        @foreach($pieces as $idx => $piece)
                            <button type="button"
                                    @click="focusPiece({{ $piece->id }})"
                                    style="left: {{ $piece->x_percent }}%; top: {{ $piece->y_percent }}%;"
                                    :class="activeItemId === {{ $piece->id }} ? 'bg-primary-600 scale-110 ring-4 ring-white' : 'bg-charcoal-heading/90 hover:bg-primary-600 ring-2 ring-white/80'"
                                    class="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-lg transition-transform transition-colors cursor-pointer tabular-nums z-10"
                                    title="{{ $piece->product->name }}"
                                    aria-label="نقطة {{ $idx + 1 }}: {{ $piece->product->name }}">
                                {{ $idx + 1 }}
                            </button>
                        @endforeach
                    </div>
                </div>

                @if($lookbook->description)
                    <p class="mt-4 text-xs sm:text-sm text-charcoal-muted leading-relaxed bg-white border border-surface-border rounded-2xl p-5">
                        {{ $lookbook->description }}
                    </p>
                @endif
            </div>

            {{-- Outfit Pieces List --}}
            <div data-fashion-grid class="lg:col-span-6 space-y-4">
                <h2 class="text-base sm:text-lg font-bold text-charcoal-heading">
                    قطع الإطلالة (<span class="tabular-nums">{{ $pieces->count() }}</span>)
                </h2>

                @forelse($pieces as $idx => $piece)
                    @php
                        $product = $piece->product;
                        $variants = $product->variants->where('is_active', true)->values();
                        $finalPrice = (float) ($product->final_price ?? $product->discount_price ?? $product->price);
                        $inStock = (bool) $product->is_available && (int) $product->available_stock > 0;
                    @endphp
                    <div id="look-piece-{{ $piece->id }}"
                         data-fashion-card
                         @click="activeItemId = {{ $piece->id }}"
                         :class="activeItemId === {{ $piece->id }} ? 'border-primary-600 ring-1 ring-primary-600/30' : 'border-surface-border'"
                         class="bg-white rounded-2xl border p-4 sm:p-5 shadow-sm transition-all space-y-3">
                        <div class="flex items-start gap-4">
                            <a href="{{ route('product.show', $product->slug ?: $product->id) }}"
                               class="relative w-20 h-24 rounded-xl bg-canvas-subtle overflow-hidden shrink-0 border border-surface-border">
                                <img src="{{ $product->image_url ?? asset('assets/fashion/hero-editorial.png') }}"
                                     alt="{{ $product->name }}"
                                     class="w-full h-full object-cover">
                                <span class="absolute top-1.5 start-1.5 w-5 h-5 rounded-full bg-charcoal-heading text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                                    {{ $idx + 1 }}
                                </span>
                            </a>

                            <div class="flex-1 min-w-0 space-y-1">
                                <div class="text-[11px] font-bold text-primary-700">
                                    {{ $product->brand?->name ?? $product->category?->name ?? settings('site_name', 'سَديم للأزياء') }}
                                </div>
                                <h3 class="text-sm font-bold text-charcoal-heading">
                                    <a href="{{ route('product.show', $product->slug ?: $product->id) }}" class="hover:text-primary-700">
                                        {{ $product->name }}
                                    </a>
                                </h3>
                                @if($piece->note)
                                    <p class="text-[11px] text-charcoal-muted">{{ $piece->note }}</p>
                                @endif
                                <div class="text-sm font-bold text-charcoal-heading tabular-nums pt-0.5">
                                    {{ number_format($finalPrice, 0) }} ج.م
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2 border-t border-surface-border">
                            @if($variants->isNotEmpty())
                                <select x-model.number="selections[{{ $piece->id }}].variant_id"
                                        class="flex-1 px-3 py-2 text-xs font-bold bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                                    @foreach($variants as $v)
                                        @php
                                            $labelParts = array_filter([$v->color?->name, $v->size?->name]);
                                            $vLabel = $labelParts !== [] ? implode(' / ', $labelParts) : ($v->sku ?: 'الأساسي');
                                        @endphp
                                        <option value="{{ $v->id }}" @disabled((int) $v->stock_quantity <= 0)>
                                            {{ $vLabel }} {{ (int) $v->stock_quantity <= 0 ? '(غير متاح)' : '' }}
                                        </option>
                                    @endforeach
                                </select>
                            @endif

                            @if($inStock)
                                <button type="button"
                                        @click.stop="addSingle({{ $piece->id }})"
                                        class="px-4 py-2 min-h-[38px] rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors shrink-0 cursor-pointer">
                                    أضف القطعة للسلة
                                </button>
                            @else
                                <span class="px-4 py-2 rounded-xl bg-canvas-subtle text-charcoal-muted text-xs font-bold text-center">
                                    نفدت الكمية
                                </span>
                            @endif
                        </div>
                    </div>
                @empty
                    <div class="bg-white border border-surface-border rounded-2xl p-8 text-center text-xs text-charcoal-muted">
                        لا توجد قطع مرتبطة بهذه الإطلالة حالياً.
                    </div>
                @endforelse
            </div>
        </div>
    </div>
</div>
@endsection
