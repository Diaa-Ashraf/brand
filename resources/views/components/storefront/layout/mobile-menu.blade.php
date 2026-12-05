{{-- resources/views/components/storefront/layout/mobile-menu.blade.php --}}
@php
    $storePhone = settings('store_phone', '01002527072');
    $storeWhatsApp = settings('store_whatsapp', '201002527072');
    $siteLogo = asset('assets/fashion/hero-editorial.png');
    $siteName = settings('site_name', 'سَديم للأزياء');
    $navCategories = $storefrontNavCategories ?? collect();
@endphp

<div x-data="{ open: false }"
     @open-mobile-menu.window="open = true"
     @keydown.escape.window="open = false"
     class="relative z-50"
     dir="rtl">

    <!-- Backdrop Overlay -->
    <div x-show="open"
         x-cloak
         x-transition:enter="transition-opacity ease-linear duration-300"
         x-transition:enter-start="opacity-0"
         x-transition:enter-end="opacity-100"
         x-transition:leave="transition-opacity ease-linear duration-300"
         x-transition:leave-start="opacity-100"
         x-transition:leave-end="opacity-0"
         @click="open = false"
         class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"></div>

    <!-- Amazon Style Side Drawer -->
    <div x-show="open"
         x-cloak
         x-transition:enter="transition ease-in-out duration-300 transform"
         x-transition:enter-start="rtl:translate-x-full ltr:-translate-x-full"
         x-transition:enter-end="translate-x-0"
         x-transition:leave="transition ease-in-out duration-300 transform"
         x-transition:leave-start="translate-x-0"
         x-transition:leave-end="rtl:translate-x-full ltr:-translate-x-full"
         class="fixed inset-y-0 start-0 max-w-[85vw] sm:max-w-xs w-full bg-white shadow-2xl flex flex-col z-50 overflow-hidden">

        <!-- Header: Atelier Warm Charcoal -->
        <div class="p-4 bg-charcoal-heading text-white flex items-center justify-between shadow-sm">
            <a href="{{ auth()->check() ? route('account.profile') : route('login') }}" 
               @click="open = false" 
               class="flex items-center gap-3 min-w-0 group">
                <div class="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center font-bold text-sm shrink-0 border border-white/20">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <div class="min-w-0">
                    <h3 class="font-black text-sm text-white truncate leading-tight">
                        @auth مرحباً، {{ auth()->user()->name }} @else مرحباً، تسجيل الدخول @endauth
                    </h3>
                    <p class="text-[11px] text-accent-300 font-bold mt-0.5">حسابك في {{ $siteName }}</p>
                </div>
            </a>
            <button @click="open = false" type="button" class="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer" aria-label="إغلاق">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>

        <!-- Scrollable Navigation Area (Amazon Style Sections) -->
        <div class="flex-1 overflow-y-auto divide-y divide-surface-border text-xs text-charcoal">

            <!-- Section 1: Core Navigation -->
            <div class="py-3 px-4 space-y-1">
                <div class="font-black text-sm text-charcoal-heading mb-2">التصفح السريع</div>
                <a href="{{ route('site.home') }}" @click="open = false" class="block py-2 px-2 hover:bg-canvas-base rounded font-semibold text-charcoal-heading">
                    الرئيسية
                </a>
                <a href="{{ route('site.products') }}" @click="open = false" class="block py-2 px-2 hover:bg-canvas-base rounded font-semibold text-charcoal-heading">
                    كل المنتجات والأسعار
                </a>
                <a href="{{ route('categories.index') }}" @click="open = false" class="block py-2 px-2 hover:bg-canvas-base rounded font-semibold text-charcoal-heading">
                    دليل جميع الأقسام
                </a>
                <a href="{{ route('orders.track') }}" @click="open = false" class="block py-2 px-2 hover:bg-canvas-base rounded font-semibold text-charcoal-heading">
                    تتبع حالة الشحنات والطلبات
                </a>
                <a href="{{ settings('google_maps_url', 'https://maps.app.goo.gl/AL2gbPB3KYh7Y2VFA?g_st=iwb') }}" target="_blank" rel="noopener noreferrer" @click="open = false" class="py-2 px-2 hover:bg-canvas-base rounded font-semibold text-charcoal-heading flex items-center justify-between">
                    <span>موقعنا (حدائق الأهرام — فرع {{ settings('site_name', 'سَديم للأزياء') }})</span>
                    <span class="text-xs text-primary-600 font-bold inline-flex items-center gap-1">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        <span>الخريطة</span>
                    </span>
                </a>
            </div>

            <!-- Section 2: Shop by Department -->
            <div class="py-3 px-4 space-y-1">
                <div class="font-black text-sm text-charcoal-heading mb-2">تسوق حسب القسم</div>
                @foreach($navCategories as $cat)
                    <a href="{{ route('category.product', $cat->id) }}" 
                       @click="open = false" 
                       class="flex items-center justify-between py-2 px-2 hover:bg-canvas-base rounded font-medium text-charcoal">
                        <span>{{ $cat->name }}</span>
                        <svg class="w-3.5 h-3.5 text-charcoal-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </a>
                @endforeach
            </div>

            <!-- Section 3: Help & Contact -->
            <div class="py-3 px-4 space-y-2">
                <div class="font-black text-sm text-charcoal-heading mb-2">المساعدة وخدمة العملاء</div>
                <a href="{{ route('contact') }}" @click="open = false" class="block py-1.5 px-2 hover:bg-canvas-base rounded font-medium text-charcoal">
                    تواصل معنا
                </a>
                <a href="{{ Route::has('about') ? route('about') : url('/about') }}" @click="open = false" class="block py-1.5 px-2 hover:bg-canvas-base rounded font-medium text-charcoal">
                    عن {{ $siteName }}
                </a>
            </div>

        </div>

        <!-- Bottom Actions (WhatsApp + Phone) -->
        <div class="p-3 bg-canvas-base border-t border-surface-border space-y-2">
            <a href="https://wa.me/{{ preg_replace('/[^0-9]/', '', $storeWhatsApp) }}?text={{ urlencode('مرحباً ' . $siteName . '، أود الاستفسار عن طلب عبر واتساب.') }}"
               target="_blank"
               rel="noopener noreferrer"
               class="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black py-2.5 px-4 rounded-md text-xs transition-colors shadow-sm">
                <span>طلب أوردر فوري عبر واتساب</span>
            </a>
            <a href="tel:{{ $storePhone }}" class="w-full flex items-center justify-center gap-2 border border-surface-border bg-white text-charcoal-heading hover:bg-canvas-base font-bold py-2 px-4 rounded-md text-xs transition-colors" dir="ltr">
                <span class="font-black">{{ $storePhone }}</span>
                <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
            </a>
        </div>

    </div>
</div>
