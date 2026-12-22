{{-- resources/views/components/storefront/layout/header.blade.php --}}
@php
    $cartCount = 0;
    try {
        $cartCount = app(\App\Services\CartService::class)->getCount();
    } catch (\Throwable $e) {
        $cartCount = session('cart') ? count(session('cart')) : 0;
    }

    $storePhone = settings('store_phone', '01002527072');
    $storeWhatsApp = preg_replace('/[^0-9]/', '', settings('store_whatsapp', '201002527072'));
    $rawSearchParam = request('q', request('search'));
    $initialSearchQuery = is_scalar($rawSearchParam) ? (string) $rawSearchParam : '';
    $categoriesList = $storefrontNavCategories ?? collect();
@endphp

<header class="sticky top-0 z-40 w-full font-sans select-none text-white shadow-md" dir="rtl"
        x-data="{ 
            selectedCategory: 'all',
            searchQuery: @js($initialSearchQuery),
            searchResults: [],
            searchLoading: false,
            searchOpen: false,
            userDropdown: false,
            locationModal: false,
            fetchResults() {
                if (!this.searchQuery || this.searchQuery.trim().length < 1) {
                    this.searchResults = [];
                    this.searchOpen = false;
                    return;
                }
                this.searchLoading = true;
                let url = '{{ route('search.autocomplete') }}?q=' + encodeURIComponent(this.searchQuery);
                if (this.selectedCategory !== 'all') {
                    url += '&category_id=' + encodeURIComponent(this.selectedCategory);
                }
                fetch(url)
                    .then(res => res.json())
                    .then(data => {
                        this.searchResults = data.results || [];
                        this.searchOpen = this.searchResults.length > 0;
                        this.searchLoading = false;
                    })
                    .catch(() => {
                        this.searchLoading = false;
                    });
            }
        }"
        @click.outside="searchOpen = false; userDropdown = false">

    <!-- Tier 1: Main Header Bar (Atelier Charcoal #262220) -->
    <div class="bg-charcoal-heading px-2 sm:px-4 py-2 sm:py-2.5">
        <div class="container mx-auto flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 md:gap-4">

            <!-- 1. Dynamic Brand Logo -->
            @php
                $headerLogo = get_site_logo();
            @endphp
            <a href="{{ route('site.home') }}"
               class="flex items-center gap-2.5 p-1.5 border border-transparent hover:border-accent-300/60 rounded-sm transition-colors group shrink-0">
                @if($headerLogo)
                    <img src="{{ $headerLogo }}"
                         alt="{{ settings('site_name', 'سَديم للأزياء') }}"
                         class="h-10 sm:h-11 w-auto max-w-[140px] object-contain shrink-0">
                @else
                    <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 text-white font-black text-base sm:text-lg flex items-center justify-center border border-accent-300/60 shadow-sm shrink-0">س</div>
                    <div class="flex flex-col text-start leading-none">
                        <div class="flex items-baseline gap-1.5">
                            <span class="text-base sm:text-xl font-black text-white tracking-tight">{{ settings('site_name', 'سَديم للأزياء') }}</span>
                            <span class="text-[10px] sm:text-xs font-bold text-accent-300 tracking-wider">SADEEM</span>
                        </div>
                        <span class="text-[9px] text-accent-200 font-semibold tracking-wider mt-0.5">أزياء وملابس عصرية</span>
                    </div>
                @endif
            </a>

            <!-- 2. Delivery Location -->
            <a href="{{ settings('google_maps_url', 'https://maps.app.goo.gl/AL2gbPB3KYh7Y2VFA?g_st=iwb') }}" 
               target="_blank" 
               rel="noopener noreferrer"
               title="عرض موقع {{ settings('site_name', 'سَديم للأزياء') }} على Google Maps"
               class="hidden md:flex items-center gap-1.5 p-1.5 border border-transparent hover:border-accent-300/60 rounded-sm transition-colors shrink-0 text-start cursor-pointer">
                <svg class="w-5 h-5 text-accent-300 shrink-0 mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div class="flex flex-col leading-tight">
                    <span class="text-[11px] text-white/70 font-normal">التوصيل إلى</span>
                    <span class="text-xs text-white font-bold whitespace-nowrap">حدائق الأهرام • الجيزة</span>
                </div>
            </a>

            <!-- 3. Search Omnibar -->
            <div class="w-full order-last sm:order-none sm:w-auto sm:flex-1 max-w-3xl sm:mx-2 relative pt-1 sm:pt-0">
                <form id="header-search-form" action="{{ route('search.index') }}" method="GET" class="w-full flex rounded-md overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-primary-500">
                    
                    <!-- Category Select Dropdown -->
                    <div class="hidden sm:flex relative bg-canvas-subtle hover:bg-canvas-dark border-s border-surface-border transition-colors shrink-0">
                        <select name="category_id" 
                                x-model="selectedCategory"
                                class="h-10 text-xs font-semibold text-charcoal-heading bg-transparent ps-3 pe-6 outline-none cursor-pointer appearance-none">
                            <option value="all">الكل</option>
                            @foreach($categoriesList as $cat)
                                <option value="{{ $cat->id }}">{{ $cat->name }}</option>
                            @endforeach
                        </select>
                        <svg class="w-3 h-3 text-charcoal-muted absolute end-2 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    <!-- Search Input Box -->
                    <input type="text"
                           name="q"
                           x-model="searchQuery"
                           @input.debounce.250ms="fetchResults()"
                           @focus="if(searchResults.length > 0) searchOpen = true"
                           placeholder="ابحث عن قمصان، فساتين، بنطلونات، براندات، أو مقاسات..."
                           autocomplete="off"
                           class="w-full h-10 px-3.5 bg-white text-charcoal-heading text-sm placeholder-charcoal-light font-medium outline-none">

                    <!-- Search Submit Button (Terracotta) -->
                    <button type="submit" 
                            class="w-12 sm:w-14 h-10 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                            aria-label="بحث">
                        <svg class="w-5 h-5 font-bold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </form>

                <!-- Live Autocomplete Dropdown -->
                <div x-show="searchOpen"
                     x-cloak
                     class="absolute top-full inset-x-0 mt-1 bg-white rounded-b-md shadow-2xl border border-surface-border z-50 divide-y divide-surface-subtle overflow-hidden text-start">
                    <template x-for="item in searchResults" :key="item.id">
                        <a :href="item.url" class="flex items-center gap-3 p-3 hover:bg-canvas-base transition-colors">
                            <img :src="item.image_url" :alt="item.name" class="w-10 h-10 object-contain rounded bg-canvas-base p-1 border border-surface-border shrink-0">
                            <div class="flex-1 min-w-0">
                                <div class="text-xs font-bold text-charcoal-heading truncate" x-text="item.name"></div>
                                <div class="text-[10px] text-charcoal-muted" x-text="item.category"></div>
                            </div>
                            <div class="text-xs font-black text-primary-600 tabular-nums shrink-0" x-text="item.price"></div>
                        </a>
                    </template>
                    <div class="p-2.5 bg-canvas-base text-center">
                        <button type="submit" form="header-search-form" class="text-xs font-bold text-primary-700 hover:text-primary-800 transition-colors cursor-pointer">
                            عرض جميع النتائج لـ "<span x-text="searchQuery"></span>"
                        </button>
                    </div>
                </div>
            </div>

            <!-- 4. Direct WhatsApp (Fast Support) -->
            <a href="https://wa.me/{{ $storeWhatsApp }}?text={{ urlencode('مرحباً ' . settings('site_name', 'سَديم للأزياء') . '، أود الاستفسار عن المقاسات والموديلات المتاحة.') }}" 
               target="_blank" 
               rel="noopener noreferrer" 
               class="hidden xl:flex items-center gap-1.5 p-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-start">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <div class="flex flex-col leading-tight">
                    <span class="text-[11px] text-white/70 font-normal">خدمة العملاء</span>
                    <span class="text-xs text-emerald-400 font-bold whitespace-nowrap">طلب عبر واتساب</span>
                </div>
            </a>

            <!-- 5. Account & Lists -->
            <div class="relative hidden sm:block shrink-0" @mouseenter="userDropdown = true" @mouseleave="userDropdown = false">
                <a href="{{ auth()->check() ? route('account.profile') : route('login') }}" 
                   class="flex items-center gap-1 p-1.5 border border-transparent hover:border-white rounded-sm transition-colors text-start cursor-pointer">
                    <div class="flex flex-col leading-tight">
                        <span class="text-[11px] text-white/70 font-normal truncate max-w-[110px]">
                            @auth مرحباً، {{ auth()->user()->name }} @else مرحباً، تسجيل الدخول @endauth
                        </span>
                        <div class="flex items-center gap-1">
                            <span class="text-xs text-white font-bold whitespace-nowrap">الحساب والقوائم</span>
                            <svg class="w-3 h-3 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </a>

                <!-- Account Hover Menu -->
                <div x-show="userDropdown"
                     x-cloak
                     class="absolute end-0 mt-1 w-56 bg-white rounded-md shadow-2xl border border-surface-border py-3 z-50 text-charcoal text-xs text-start">
                    @auth
                        <div class="px-4 pb-2 mb-2 border-b border-surface-border">
                            <div class="font-bold text-charcoal-heading truncate">{{ auth()->user()->name }}</div>
                            <div class="text-[10px] text-charcoal-muted truncate">{{ auth()->user()->phone }}</div>
                        </div>
                        <a href="{{ route('account.profile') }}" class="block px-4 py-2 hover:bg-canvas-base hover:text-primary-700">الملف الشخصي</a>
                        <a href="{{ route('account.orders') }}" class="block px-4 py-2 hover:bg-canvas-base hover:text-primary-700">طلباتي ومشترياتي</a>
                        @if(auth()->user()->isAdmin())
                            <a href="{{ route('admin.dashboard') }}" class="block px-4 py-2 hover:bg-primary-50 text-primary-700 font-bold">لوحة التحكم والإدارة</a>
                        @endif
                        <div class="pt-2 mt-2 border-t border-surface-border">
                            <form action="{{ route('logout') }}" method="POST">
                                @csrf
                                <button type="submit" class="w-full text-start px-4 py-1.5 text-primary-700 hover:bg-primary-50 font-bold">تسجيل الخروج</button>
                            </form>
                        </div>
                    @else
                        <div class="px-4 pb-3 mb-2 border-b border-surface-border text-center">
                            <a href="{{ route('login') }}" class="block w-full py-2 bg-primary-600 hover:bg-primary-700 text-white font-black rounded-md shadow-sm mb-1">
                                تسجيل الدخول
                            </a>
                            <span class="text-[10px] text-charcoal-muted">عميل جديد؟ <a href="{{ route('login') }}" class="text-primary-700 font-bold underline">ابدأ من هنا</a></span>
                        </div>
                        <a href="{{ route('orders.track') }}" class="block px-4 py-2 hover:bg-canvas-base">تتبع الطلبات والشحنات</a>
                        <a href="{{ route('site.products') }}" class="block px-4 py-2 hover:bg-canvas-base">كتالوج المنتجات</a>
                    @endauth
                </div>
            </div>

            <!-- 6. Orders -->
            <a href="{{ route('orders.track') }}" 
               class="hidden lg:flex flex-col p-1.5 border border-transparent hover:border-white rounded-sm transition-colors text-start shrink-0 leading-tight">
                <span class="text-[11px] text-white/70 font-normal">تتبع</span>
                <span class="text-xs text-white font-bold whitespace-nowrap">الطلبات والشحنات</span>
            </a>

            <!-- 7. Cart Button with High-Contrast Counter Pill -->
            <button type="button"
                    @click.prevent="$dispatch('open-cart-drawer')"
                    class="flex items-center gap-2 p-1.5 px-2.5 border border-white/15 hover:border-[#D9B98C] rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer shrink-0 group">
                <div class="relative flex items-center">
                    <svg class="w-7 h-7 text-white group-hover:text-accent-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span id="cart-badge-count"
                          class="absolute -top-2 -end-2 min-w-[22px] h-[22px] px-1 rounded-full bg-primary-600 text-white border-2 border-[#1A1614] text-[11px] font-black leading-none flex items-center justify-center shadow-md tabular-nums transition-transform duration-200">
                        {{ $cartCount }}
                    </span>
                </div>
                <span class="hidden sm:inline text-xs text-white font-black">العربة</span>
            </button>

        </div>
    </div>

    <!-- Tier 2: Sub-Navigation Bar (Atelier Warm Ink #3D3632) -->
    <div class="bg-charcoal border-t border-white/10 px-2 sm:px-4 text-xs font-semibold">
        <div class="container mx-auto flex items-center justify-between">
            
            <!-- Horizontal Sub-Nav Links -->
            <div class="flex items-center overflow-x-auto no-scrollbar py-1 gap-1">
                
                <!-- All Menu Trigger -->
                <button type="button" 
                        @click="$dispatch('open-mobile-menu')"
                        class="flex items-center gap-1.5 px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 font-bold text-white cursor-pointer">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span>الكل</span>
                </button>

                <!-- Core Category Links -->
                <a href="{{ route('categories.index') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white font-bold whitespace-nowrap {{ request()->routeIs('categories.index') ? 'border-white bg-white/10' : '' }}">
                    جميع الأقسام
                </a>

                @foreach(($storefrontNavCategories ?? collect())->take(6) as $navCat)
                    <a href="{{ route('category.product', $navCat->id) }}" 
                       class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap">
                        {{ $navCat->name }}
                    </a>
                @endforeach

                <a href="{{ route('site.products') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap">
                    كل المنتجات
                </a>

                <a href="{{ route('brands.index') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap {{ request()->routeIs('brands.*') ? 'border-white bg-white/10' : '' }}">
                    الماركات
                </a>

                <a href="{{ route('collections.index') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap {{ request()->routeIs('collections.*') ? 'border-white bg-white/10' : '' }}">
                    المجموعات
                </a>

                <a href="{{ route('lookbook.index') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-accent-300 font-bold whitespace-nowrap {{ request()->routeIs('lookbook.*') ? 'border-white bg-white/10' : '' }}">
                    اللوك بوك
                </a>

                <a href="{{ settings('google_maps_url', 'https://maps.app.goo.gl/AL2gbPB3KYh7Y2VFA?g_st=iwb') }}" 
                   target="_blank"
                   rel="noopener noreferrer"
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap flex items-center gap-1"
                   title="عرض موقعنا على Google Maps">
                    <svg class="w-3.5 h-3.5 text-accent-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>موقعنا (حدائق الأهرام)</span>
                </a>

                <a href="{{ route('contact') }}" 
                   class="px-2.5 py-1.5 border border-transparent hover:border-white rounded-sm transition-colors shrink-0 text-white whitespace-nowrap">
                    تواصل معنا
                </a>
            </div>

            <!-- Right/Left Promo Strip Message -->
            <div class="hidden xl:flex items-center gap-2 py-1 px-2 border border-transparent hover:border-white/40 rounded-sm shrink-0">
                <span class="text-accent-300 font-black text-xs">تشكيلة الموسم الجديد</span>
                <span class="text-white/40">|</span>
                <span class="text-white/80 text-[11px] font-medium">استبدال واسترجاع مرن لجميع المقاسات</span>
            </div>

        </div>
    </div>

</header>
