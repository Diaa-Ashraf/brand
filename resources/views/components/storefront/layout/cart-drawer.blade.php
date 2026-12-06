{{-- resources/views/components/storefront/layout/cart-drawer.blade.php --}}
<div x-data="{
        open: false,
        items: [],
        totals: { formatted_subtotal: '0.00 ج.م', formatted_total: '0.00 ج.م', total: 0, subtotal: 0, count: 0 },
        loading: false,
        freeDeliveryThreshold: {{ (float) settings('free_delivery_threshold', 0) }},

        get progressPercent() {
            const sub = parseFloat(this.totals.subtotal) || 0;
            return Math.min(100, Math.round((sub / this.freeDeliveryThreshold) * 100));
        },

        get remainingForFreeDelivery() {
            const sub = parseFloat(this.totals.subtotal) || 0;
            return Math.max(0, this.freeDeliveryThreshold - sub);
        },

        init() {
            window.addEventListener('cart-updated', (e) => {
                // Never open drawer if user is already on the dedicated cart page or checkout
                const isCartOrCheckout = window.location.pathname.includes('/cart') || window.location.pathname.includes('/checkout');
                const shouldOpen = (e.detail && e.detail.openDrawer === true) && !isCartOrCheckout;
                this.fetchCartData(shouldOpen);
            });
            window.addEventListener('open-cart-drawer', () => {
                const isCartOrCheckout = window.location.pathname.includes('/cart') || window.location.pathname.includes('/checkout');
                if (!isCartOrCheckout) {
                    this.open = true;
                    this.fetchCartData(false);
                }
            });
        },

        fetchCartData(autoOpen = false) {
            this.loading = true;
            fetch('{{ route('cart.payload') }}')
                .then(res => res.json())
                .then(data => {
                    this.loading = false;
                    this.items = data.items || [];
                    this.totals = data.totals || {};
                    if (autoOpen && this.items.length > 0) {
                        this.open = true;
                    }
                })
                .catch(() => {
                    this.loading = false;
                });
        },

        updateQty(key, newQty) {
            if (newQty < 1) return;
            fetch('{{ route('update.cart.quantity') }}', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content,
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ key: key, quantity: newQty })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    this.fetchCartData(false);
                    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: data.cart_count } }));
                } else {
                    toastr.error(data.message || 'تعذر تحديث الكمية');
                }
            });
        },

        removeItem(key) {
            fetch('{{ route('removefromcart') }}', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content,
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ key: key })
            })
            .then(res => res.json())
            .then(data => {
                this.fetchCartData(false);
                window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: data.cart_count } }));
                toastr.success('تم حذف الصنف من السلة');
            });
        }
    }"
    @keydown.escape.window="open = false"
    x-cloak
    class="relative z-[9999]">

    <!-- Backdrop overlay -->
    <div x-show="open" 
         x-transition:enter="transition-opacity ease-linear duration-300"
         x-transition:enter-start="opacity-0"
         x-transition:enter-end="opacity-100"
         x-transition:leave="transition-opacity ease-linear duration-300"
         x-transition:leave-start="opacity-100"
         x-transition:leave-end="opacity-0"
         @click="open = false"
         class="fixed inset-0 bg-charcoal-heading/60 backdrop-blur-sm"></div>

    <!-- Drawer Panel -->
    <div x-show="open" 
         x-transition:enter="transition ease-in-out duration-300 transform"
         x-transition:enter-start="rtl:translate-x-full ltr:-translate-x-full"
         x-transition:enter-end="translate-x-0"
         x-transition:leave="transition ease-in-out duration-300 transform"
         x-transition:leave-start="translate-x-0"
         x-transition:leave-end="rtl:translate-x-full ltr:-translate-x-full"
         class="fixed inset-y-0 start-0 max-w-md w-full bg-white shadow-2xl flex flex-col z-50 text-start"
         dir="rtl">
        
        <!-- Header -->
        <div class="p-4 sm:p-5 bg-charcoal-heading text-white flex items-center justify-between shadow-md">
            <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center font-black text-sm text-accent-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
                <div>
                    <h3 class="font-black text-sm sm:text-base text-white">سلة طلباتك</h3>
                    <p class="text-[10px] text-accent-200">{{ settings('site_name', 'سَديم للأزياء') }} • تشكيلة متكاملة</p>
                </div>
            </div>

            <button type="button" 
                    @click="open = false" 
                    class="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <!-- Delivery policy -->
        @if((float) settings('free_delivery_threshold', 0) > 0)
        <div class="p-3.5 bg-canvas-base border-b border-surface-border text-xs space-y-1.5">
            <div class="flex items-center justify-between font-bold">
                <span class="text-charcoal-heading" x-show="remainingForFreeDelivery > 0">
                    أضف بقيمة <strong class="text-primary-600 tabular-nums" x-text="remainingForFreeDelivery.toFixed(1) + ' ج.م'"></strong> لتحصل على <strong>توصيل مجاني</strong>
                </span>
                <span class="text-secondary-600 font-black flex items-center gap-1" x-show="remainingForFreeDelivery <= 0">
                    <span>تم تطبيق خصم التوصيل للطلب</span>
                </span>
                <span class="text-[10px] text-charcoal-muted font-bold tabular-nums" x-text="progressPercent + '%'"></span>
            </div>

            <div class="w-full h-2 rounded-full bg-surface-border overflow-hidden">
                <div class="w-full h-full bg-gradient-to-r from-primary-600 to-secondary-500 origin-right transition-transform duration-300 ease-out rounded-full"
                     :style="'transform: scaleX(' + (Math.min(100, Math.max(0, progressPercent)) / 100) + ')'"></div>
            </div>
        </div>
        @else
        <div class="p-3.5 bg-primary-50 border-b border-primary-100 text-xs text-primary-900 font-semibold">
            تكلفة التوصيل تُحدد مع الفرع قبل التحصيل.
        </div>
        @endif

        <!-- Items Scroll Area -->
        <div class="flex-1 overflow-y-auto p-4 divide-y divide-surface-border">
            <template x-if="items.length > 0">
                <div>
                    <template x-for="item in items" :key="item.key">
                        <div class="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3">
                            <!-- Image -->
                            <div class="w-14 h-14 rounded-2xl bg-canvas-base border border-surface-border p-1 shrink-0 overflow-hidden flex items-center justify-center">
                                <template x-if="item.image">
                                    <img :src="item.image" :alt="item.name" class="w-full h-full object-contain">
                                </template>
                                <template x-if="!item.image">
                                    <svg class="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </template>
                            </div>

                            <!-- Details -->
                            <div class="flex-1 min-w-0 space-y-1">
                                <h4 class="font-black text-xs text-charcoal-heading truncate" x-text="item.name"></h4>
                                
                                <!-- Color / Size Variant or Portion label -->
                                <template x-if="item.color_name || item.size_name || item.portion_label">
                                    <div class="flex items-center flex-wrap gap-1">
                                        <template x-if="item.color_name">
                                            <span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-canvas-subtle text-charcoal-heading border border-surface-border">
                                                <template x-if="item.variant_hex">
                                                    <span class="w-2 h-2 rounded-full border border-black/15" :style="'background-color:' + item.variant_hex"></span>
                                                </template>
                                                <span x-text="item.color_name"></span>
                                            </span>
                                        </template>
                                        <template x-if="item.size_name">
                                            <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-black bg-accent-100 text-charcoal-heading" x-text="item.size_name"></span>
                                        </template>
                                        <template x-if="!item.color_name && !item.size_name && item.portion_label">
                                            <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-black bg-accent-100 text-charcoal-heading" x-text="item.portion_label"></span>
                                        </template>
                                    </div>
                                </template>

                                <!-- Notes -->
                                <template x-if="item.notes">
                                    <p class="text-[10px] text-charcoal-muted truncate" x-text="'ملاحظة: ' + item.notes"></p>
                                </template>

                                <div class="flex items-center justify-between pt-1">
                                    <!-- Stepper -->
                                    <div class="flex items-center border border-surface-border rounded-lg bg-canvas-base p-0.5 text-xs">
                                        <button type="button" 
                                                @click="updateQty(item.key, item.quantity - 1)" 
                                                class="w-9 h-9 flex items-center justify-center bg-white rounded text-charcoal-heading font-black shadow-sm hover:bg-accent-100">
                                            -
                                        </button>
                                        <span class="w-7 text-center font-black tabular-nums text-xs" x-text="item.quantity"></span>
                                        <button type="button" 
                                                @click="updateQty(item.key, item.quantity + 1)" 
                                                class="w-9 h-9 flex items-center justify-center bg-white rounded text-charcoal-heading font-black shadow-sm hover:bg-accent-100">
                                            +
                                        </button>
                                    </div>

                                    <!-- Price -->
                                    <span class="font-black text-xs text-primary-600 tabular-nums" x-text="(item.price_usd * item.quantity).toFixed(2) + ' ج.م'"></span>
                                </div>
                            </div>

                            <!-- Delete -->
                            <button type="button" 
                                    @click="removeItem(item.key)"
                                    class="text-charcoal-light hover:text-primary-600 p-1.5 rounded-lg">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>
                    </template>
                </div>
            </template>

            <!-- Empty Drawer State -->
            <template x-if="items.length === 0">
                <div class="py-16 text-center space-y-3">
                    <div class="w-16 h-16 rounded-3xl bg-primary-50 text-primary-600 flex items-center justify-center mx-auto border border-primary-200">
                        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <h4 class="font-black text-sm text-charcoal-heading">سلة التسوق فارغة</h4>
                    <p class="text-xs text-charcoal-muted max-w-xs mx-auto">تصفح تشكيلة الملابس وأضف القطع إلى سلتك.</p>
                </div>
            </template>
        </div>

        <!-- Footer Checkout Actions -->
        <div class="p-4 sm:p-5 bg-white border-t border-surface-border space-y-3 shadow-lg" x-show="items.length > 0">
            <div class="space-y-1.5 text-xs">
                <div class="flex items-center justify-between">
                    <span class="text-charcoal-secondary font-bold">المجموع الفرعي:</span>
                    <span class="font-bold text-charcoal-heading tabular-nums" x-text="totals.formatted_subtotal"></span>
                </div>

                <template x-if="totals.has_coupon && totals.discount_amount > 0">
                    <div class="flex items-center justify-between text-xs text-secondary-700 bg-secondary-50 px-2.5 py-1 rounded-lg border border-secondary-200 font-bold">
                        <span>خصم الكوبون (<span x-text="totals.coupon_code"></span>):</span>
                        <span class="tabular-nums">- <span x-text="totals.formatted_discount"></span></span>
                    </div>
                </template>

                <div class="flex items-center justify-between pt-1 border-t border-surface-border font-black">
                    <span class="text-charcoal-heading">الإجمالي النهائي:</span>
                    <span class="text-base text-primary-700 tabular-nums" x-text="totals.formatted_total"></span>
                </div>
            </div>

            <div class="space-y-2">
                <div class="grid grid-cols-2 gap-2">
                    <a href="{{ route('cart') }}" 
                       @click="open = false"
                       class="py-2.5 px-3 rounded-xl border border-surface-border hover:bg-canvas-base text-charcoal-heading font-black text-xs text-center transition-all flex items-center justify-center gap-1">
                        <span>عرض السلة</span>
                    </a>

                    <a href="{{ route('checkout.index') }}" 
                       @click="open = false"
                       class="py-2.5 px-3 rounded-xl bg-primary-700 hover:bg-primary-800 active:scale-[0.98] text-white font-black text-xs text-center shadow-sm transition-transform flex items-center justify-center gap-1.5">
                        <span>إتمام الطلب أونلاين</span>
                        <svg class="w-3.5 h-3.5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
                    </a>
                </div>

                <!-- WhatsApp Quick Checkout from Drawer -->
                <a href="{{ route('cart') }}" 
                   @click="open = false"
                   class="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs text-center shadow-sm transition-colors flex items-center justify-center gap-1.5">
                    <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86.174.086.275.073.376-.044.101-.116.433-.506.549-.68.116-.173.231-.144.39-.086s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824z" />
                    </svg>
                    <span>طلب ومتابعة عبر واتساب</span>
                </a>
            </div>
        </div>

    </div>
</div>
