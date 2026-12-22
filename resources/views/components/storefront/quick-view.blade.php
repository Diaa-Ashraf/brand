<div x-data="quickViewModal(@js(route('product.quick-view', ['id' => '__ID__'])))"
     @open-quick-view.window="open($event.detail.id, $event.detail.colorId || null)"
     @keydown.escape.window="close()"
     x-show="isOpen"
     x-cloak
     class="fixed inset-0 z-50 flex items-center justify-center p-4"
     role="dialog"
     aria-modal="true"
     aria-label="معاينة سريعة للمنتج"
     dir="rtl">

    <div @click="close()" class="fixed inset-0 bg-charcoal-heading/60 backdrop-blur-sm"></div>

    <div class="relative w-full max-w-3xl max-h-[calc(100dvh-2rem)] bg-white border border-surface-border rounded-2xl shadow-xl overflow-y-auto z-10">
        <button type="button"
                @click="close()"
                class="absolute top-3 end-3 w-9 h-9 rounded-xl border border-surface-border bg-white/95 hover:bg-canvas-subtle text-charcoal-heading flex items-center justify-center cursor-pointer z-20"
                aria-label="إغلاق المعاينة السريعة">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        </button>

        {{-- Loading State --}}
        <div x-show="loading" class="p-12 text-center text-sm font-bold text-charcoal-muted">
            جاري تحميل تفاصيل القطعة...
        </div>

        {{-- Error State --}}
        <div x-show="!loading && error" class="p-10 text-center space-y-3">
            <p class="text-sm font-bold text-primary-700" x-text="error"></p>
            <button type="button" @click="close()" class="px-5 py-2.5 min-h-[36px] rounded-xl bg-charcoal-heading text-white text-xs font-bold cursor-pointer">
                إغلاق
            </button>
        </div>

        {{-- Product Preview Content --}}
        <template x-if="!loading && product">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-7">
                <div class="aspect-[3/4] rounded-2xl bg-canvas-subtle overflow-hidden border border-surface-border">
                    <img :src="activeImage" :alt="product.name" class="w-full h-full object-cover">
                </div>

                <div class="flex flex-col space-y-4">
                    <div class="space-y-1">
                        <div class="flex flex-wrap items-center gap-2 text-[11px] font-bold text-primary-700">
                            <span x-show="product.brand" x-text="product.brand"></span>
                            <span x-show="product.brand && product.category" class="text-charcoal-light">/</span>
                            <span x-show="product.category" class="text-charcoal-muted" x-text="product.category"></span>
                        </div>
                        <h3 class="text-lg sm:text-xl font-bold text-charcoal-heading" x-text="product.name"></h3>
                    </div>

                    <div class="flex items-baseline gap-2.5">
                        <template x-if="effectivePrice() > 0">
                            <div class="flex items-baseline gap-2">
                                <span class="text-xl font-bold text-charcoal-heading tabular-nums"
                                      x-text="Number(effectivePrice()).toLocaleString('en-US') + ' ج.م'"></span>
                                <span x-show="product.has_discount"
                                      class="text-xs text-charcoal-light line-through tabular-nums"
                                      x-text="Number(product.price).toLocaleString('en-US') + ' ج.م'"></span>
                            </div>
                        </template>
                        <template x-if="effectivePrice() <= 0">
                            <span class="text-sm font-bold text-secondary-700">تواصل للاستفسار عن السعر</span>
                        </template>
                    </div>

                    {{-- Quick View Colors --}}
                    <div x-show="colors().length > 0" class="space-y-2">
                        <div class="flex items-center gap-2 text-xs font-bold text-charcoal-heading">
                            <span>اللون:</span>
                            <span class="text-primary-700" x-text="selectedColorName()"></span>
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            <template x-for="c in colors()" :key="c.id">
                                <button type="button"
                                        @click="selectColor(c.id)"
                                        class="w-9 h-9 rounded-full inline-flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                                        :class="selectedColorId === c.id ? 'ring-2 ring-primary-600' : ''"
                                        :title="c.name"
                                        :aria-label="c.name">
                                    <span class="w-5 h-5 rounded-full border border-black/15" :style="'background-color:' + c.hex"></span>
                                </button>
                            </template>
                        </div>
                    </div>

                    {{-- Quick View Sizes --}}
                    <div x-show="sizesForColor().length > 0" class="space-y-2">
                        <div class="flex items-center gap-2 text-xs font-bold text-charcoal-heading">
                            <span>المقاس:</span>
                            <span class="text-primary-700" x-text="selectedSizeName()"></span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <template x-for="s in sizesForColor()" :key="s.id">
                                <button type="button"
                                        @click="selectSize(s.id)"
                                        :disabled="s.stock_quantity < 1"
                                        class="min-w-[44px] min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                                        :class="selectedSizeId === s.id ? 'bg-charcoal-heading text-white border-charcoal-heading' : 'bg-white text-charcoal-heading border-surface-border hover:border-charcoal-muted'"
                                        x-text="s.name"></button>
                            </template>
                        </div>
                    </div>

                    <div class="text-xs font-bold"
                         :class="maxStock() > 0 ? 'text-secondary-700' : 'text-primary-700'"
                         x-text="maxStock() > 0 ? ('متوفر (' + maxStock() + ' قطعة)') : 'نفد المخزون لهذا الخيار'"></div>

                    <div class="mt-auto pt-4 border-t border-surface-border space-y-2.5">
                        <div class="flex items-center gap-2.5">
                            <div x-show="effectivePrice() > 0 && maxStock() > 0"
                                 class="inline-flex items-center rounded-xl border border-surface-border bg-canvas-base shrink-0">
                                <button type="button"
                                        @click="decrementQty()"
                                        :disabled="quantity <= 1"
                                        class="w-9 h-[42px] text-sm font-black text-charcoal-heading hover:text-primary-700 disabled:opacity-40 cursor-pointer"
                                        aria-label="تقليل الكمية">-</button>
                                <span class="w-8 text-center text-xs font-black text-charcoal-heading tabular-nums" x-text="quantity"></span>
                                <button type="button"
                                        @click="incrementQty()"
                                        :disabled="quantity >= maxStock()"
                                        class="w-9 h-[42px] text-sm font-black text-charcoal-heading hover:text-primary-700 disabled:opacity-40 cursor-pointer"
                                        aria-label="زيادة الكمية">+</button>
                            </div>

                            <button type="button"
                                    x-show="effectivePrice() > 0"
                                    @click="addToCart()"
                                    :disabled="adding || maxStock() < 1"
                                    class="flex-1 py-2.5 px-4 min-h-[42px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50">
                                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                </svg>
                                <span x-text="adding ? 'جاري الإضافة...' : 'أضف إلى السلة'"></span>
                            </button>
                        </div>

                        <a :href="product.url"
                           class="w-full py-2.5 px-4 min-h-[40px] rounded-xl border border-surface-border bg-canvas-base hover:bg-canvas-subtle text-charcoal-heading text-xs font-bold inline-flex items-center justify-center transition-colors">
                            التفاصيل الكاملة
                        </a>
                    </div>
                </div>
            </div>
        </template>
    </div>
</div>
