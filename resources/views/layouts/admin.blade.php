<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}" dir="{{ app()->getLocale() === 'ar' ? 'rtl' : 'ltr' }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>@yield('title', 'لوحة التحكم') | {{ settings('site_name', 'حورس للأزياء') }}</title>

    @php
        $siteFavicon = get_site_favicon();
    @endphp
    @if($siteFavicon)
        <link rel="icon" href="{{ $siteFavicon }}">
        <link rel="shortcut icon" href="{{ $siteFavicon }}">
        <link rel="apple-touch-icon" href="{{ $siteFavicon }}">
    @else
        <link rel="icon" href="{{ asset('assets/site/img/horus-mark.png') }}">
    @endif

    <!-- Google Arabic Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">

    <!-- Tailwind & App Assets via Vite -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        [x-cloak] {
            display: none !important;
        }
        body {
            font-family: 'Cairo', 'Alexandria', sans-serif;
        }
        .admin-scrollbar::-webkit-scrollbar {
            width: 4px;
        }
        .admin-scrollbar::-webkit-scrollbar-thumb {
            background: #D9B98C;
            border-radius: 4px;
        }
    </style>

    @stack('styles')
</head>
<body class="horus-admin-shell bg-canvas-base text-charcoal antialiased overflow-hidden"
      x-data="{
          sidebarCollapsed: localStorage.getItem('horus_admin_sidebar_collapsed') === 'true',
          mobileSidebarOpen: false,
          toggleSidebar() {
              this.sidebarCollapsed = !this.sidebarCollapsed;
              localStorage.setItem('horus_admin_sidebar_collapsed', this.sidebarCollapsed);
          }
      }">

    <!-- Mobile Sidebar Backdrop Overlay -->
    <div x-show="mobileSidebarOpen" 
         x-cloak
         @click="mobileSidebarOpen = false"
         x-transition:enter="transition-opacity ease-out duration-300"
         x-transition:enter-start="opacity-0"
         x-transition:enter-end="opacity-100"
         x-transition:leave="transition-opacity ease-in duration-200"
         x-transition:leave-start="opacity-100"
         x-transition:leave-end="opacity-0"
         class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"></div>

    <!-- Master Layout Wrapper -->
    <div class="flex h-screen w-screen overflow-hidden">
        
        <!-- 1. Collapsible & Responsive Sidebar -->
        <aside :class="{
                   'w-72': !sidebarCollapsed || mobileSidebarOpen,
                   'lg:w-20': sidebarCollapsed && !mobileSidebarOpen,
                   'translate-x-0': mobileSidebarOpen,
                   'max-lg:rtl:translate-x-full max-lg:ltr:-translate-x-full': !mobileSidebarOpen
               }"
               class="fixed lg:static inset-y-0 start-0 max-lg:w-72 flex-shrink-0 bg-white border-e border-surface-border flex flex-col h-full z-50 lg:z-30 shadow-sm transition-transform duration-300 ease-out">
            
            <!-- Brand & Sidebar Toggle -->
            @php
                $adminLogo = get_site_logo();
            @endphp
            <div class="h-20 flex items-center justify-between px-4 sm:px-6 border-b border-surface-border bg-canvas-base/70">
                <a href="{{ route('admin.dashboard') }}" class="flex items-center gap-3 overflow-hidden group">
                    @if($adminLogo)
                        <div class="w-11 h-11 rounded-2xl bg-[#262220] p-1 flex items-center justify-center shadow-md shrink-0 border border-[#D9B98C]/40 overflow-hidden group-hover:scale-105 transition-transform">
                            <img src="{{ $adminLogo }}" alt="{{ settings('site_name', 'سَديم للأزياء') }}" class="w-full h-full object-contain">
                        </div>
                    @else
                        <div class="horus-brand-mark w-10 h-10 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-black text-xl shadow-md shrink-0 border border-primary-300">
                            س
                        </div>
                    @endif
                    <div x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="min-w-0">
                        <div class="flex items-center gap-1.5">
                            <h1 class="font-black text-sm text-charcoal-heading leading-tight truncate">
                                {{ settings('site_name', 'حورس للأزياء') }}
                            </h1>
                            <span class="px-1.5 py-0.5 rounded text-[9px] font-black bg-secondary-500 text-white tracking-wider">أزياء</span>
                        </div>
                        <span class="text-[10px] text-charcoal-muted block truncate font-bold">لوحة الإدارة والتحكم</span>
                    </div>
                </a>

                <!-- Desktop Collapse Button inside Sidebar Header -->
                <button type="button" 
                        @click="toggleSidebar()" 
                        class="hidden lg:flex w-8 h-8 rounded-lg bg-canvas-base hover:bg-accent-100 text-primary-700 items-center justify-center transition-colors shrink-0 cursor-pointer"
                        :title="sidebarCollapsed ? 'توسيع القائمة' : 'تصغير القائمة'">
                    <svg class="w-4 h-4 transition-transform duration-300 rtl:rotate-180" 
                         :class="{ 'rotate-180 rtl:rotate-0': sidebarCollapsed }" 
                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/>
                    </svg>
                </button>

                <!-- Mobile Close Button -->
                <button type="button" 
                        @click="mobileSidebarOpen = false" 
                        class="flex lg:hidden w-8 h-8 rounded-lg bg-canvas-subtle text-charcoal-secondary items-center justify-center">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <!-- Sidebar Navigation Menu -->
            <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1 admin-scrollbar">
                
                {{-- 1. Dashboard --}}
                <a href="{{ route('admin.dashboard') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.dashboard') || request()->routeIs('admin.index') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="الرئيسية والإحصائيات">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">الرئيسية والإحصائيات</span>
                </a>

                {{-- 2. Orders --}}
                <a href="{{ route('admin.orders.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.orders.*') || request()->routeIs('orders.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="إدارة الطلبات والتوصيل">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">الطلبات والتوصيل</span>
                </a>

                {{-- 2b. Returns & Exchanges --}}
                <a href="{{ route('admin.returns.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.returns.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="طلبات الاسترجاع والاستبدال">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">الاسترجاع والاستبدال</span>
                </a>

                {{-- 3. Products & Portions --}}
                <a href="{{ route('admin.products.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.products.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="المنتجات والأوزان">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">المنتجات والأوزان والأسعار</span>
                </a>

                {{-- 4. Categories --}}
                <a href="{{ route('admin.categories.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.categories.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="التصنيفات الفرعية">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">التصنيفات الفرعية</span>
                </a>

                {{-- 4b. Sections --}}
                <a href="{{ route('admin.sections.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.sections.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="الأقسام الرئيسية">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">الأقسام الرئيسية</span>
                </a>

                {{-- 4c. Brands --}}
                <a href="{{ route('admin.brands.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.brands.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="العلامات التجارية">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">العلامات التجارية</span>
                </a>

                {{-- 4d. Colors --}}
                <a href="{{ route('admin.colors.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.colors.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="الألوان">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">الألوان</span>
                </a>

                {{-- 4e. Sizes --}}
                <a href="{{ route('admin.sizes.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.sizes.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="المقاسات">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6h18M3 12h18M3 18h18"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">المقاسات</span>
                </a>

                {{-- 4f. Size Guides --}}
                <a href="{{ route('admin.size-guides.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.size-guides.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="أدلة المقاسات">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">أدلة المقاسات</span>
                </a>

                {{-- 4g. Collections --}}
                <a href="{{ route('admin.collections.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.collections.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="المجموعات الموسمية">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">المجموعات الموسمية</span>
                </a>

                {{-- 4h. Lookbooks --}}
                <a href="{{ route('admin.lookbooks.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.lookbooks.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="إطلالات اللوك بوك">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">اللوك بوك (Lookbook)</span>
                </a>

                {{-- 5. Branches (4 Ameriya Branches) --}}
                <a href="{{ route('admin.branches.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.branches.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="موقع المؤسسة">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">موقع المؤسسة</span>
                </a>

                {{-- 6. Deals & Discounts --}}
                <a href="{{ route('admin.deals.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.deals.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="صفقات وتخفيضات اليوم">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">صفقات وتخفيضات اليوم</span>
                </a>

                {{-- 8. Coupons & Promo Codes --}}
                <a href="{{ route('admin.coupons.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.coupons.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="كوبونات وقسائم الخصم">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">كوبونات وقسائم الخصم</span>
                </a>

                {{-- 8. Comprehensive Reports & Performance --}}
                <a href="{{ route('admin.reports.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.reports.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="التقارير الشاملة">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">التقارير الشاملة والمبيعات</span>
                </a>

                {{-- Product Reviews --}}
                <a href="{{ route('admin.reviews.index') }}"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.reviews.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="إدارة التقييمات">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">إدارة التقييمات</span>
                </a>

                {{-- 9. Banners --}}
                <a href="{{ route('admin.banners.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.banners.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="بانرات الواجهة">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">بانرات الواجهة وسلايدر الهيرو</span>
                </a>

                {{-- 10. Hero Feature Cards --}}
                <a href="{{ route('admin.hero-cards.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.hero-cards.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="كروت واجهة الهيرو">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">كروت وبطاقات واجهة الهيرو</span>
                </a>

                {{-- 12. Job Applications --}}
                <a href="{{ route('admin.job-applications.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.job-applications.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="طلبات التوظيف">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">طلبات التوظيف والوظائف</span>
                </a>

                {{-- 13. Contact Messages --}}
                <a href="{{ route('admin.contact-messages.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.contact-messages.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="رسائل واستفسارات العملاء">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">رسائل واستفسارات العملاء</span>
                </a>

                {{-- 14. Notifications Center --}}
                <a href="{{ route('admin.notifications.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.notifications.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="مركز وتاريخ الإشعارات">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">مركز وتاريخ الإشعارات</span>
                </a>

                <div class="border-t border-surface-border my-2"></div>

                {{-- 15. Users --}}
                <a href="{{ route('admin.users.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.users.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="المستخدمين والمشرفين">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">المستخدمين والمشرفين</span>
                </a>

                {{-- 15. Settings --}}
                <a href="{{ route('admin.settings.index') }}" 
                   class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors {{ request()->routeIs('admin.settings.*') ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-primary-700 to-primary-900 text-white shadow-md shadow-primary-900/20' : 'text-charcoal hover:bg-canvas-base hover:text-primary-700' }}"
                   :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center px-2' : ''"
                   title="إعدادات المتجر">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">إعدادات المتجر العامة</span>
                </a>

                {{-- Live Store Preview --}}
                <div class="pt-2">
                    <a href="{{ route('site.home') }}" 
                       target="_blank" 
                       class="flex items-center gap-2 w-full py-2.5 px-3 rounded-xl bg-canvas-base hover:bg-accent-100 text-charcoal-heading text-xs font-bold border border-surface-border transition-all justify-center"
                       title="معاينة المتجر المباشر">
                        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                        </svg>
                        <span x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="truncate">معاينة المتجر</span>
                    </a>
                </div>

            </nav>

            <!-- Bottom Profile / Logout -->
            <div class="p-3 sm:p-4 border-t border-surface-border bg-canvas-base/70">
                <div class="flex items-center gap-3" :class="(sidebarCollapsed && !mobileSidebarOpen) ? 'justify-center' : ''">
                    <div class="w-8 h-8 rounded-xl bg-primary-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-sm">
                        {{ mb_substr(auth()->user()->name ?? 'H', 0, 1) }}
                    </div>
                    <div x-show="!sidebarCollapsed || mobileSidebarOpen" x-transition.opacity.duration.200ms class="min-w-0 flex-1">
                        <p class="text-xs font-bold text-charcoal-heading truncate">{{ auth()->user()->name ?? 'مدير حورس' }}</p>
                        <span class="text-[10px] text-primary-600 block truncate font-medium">مشرف عام المتجر</span>
                    </div>
                    <form x-show="!sidebarCollapsed || mobileSidebarOpen" action="{{ route('logout') }}" method="POST">
                        @csrf
                        <button type="submit" class="text-primary-600 hover:text-primary-800 p-1 cursor-pointer transition-colors" title="تسجيل الخروج">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                            </svg>
                        </button>
                    </form>
                </div>
            </div>

        </aside>

        <!-- 2. Main Content Viewport -->
        <div class="flex-1 flex flex-col min-w-0 h-full overflow-y-auto bg-canvas-base">
            
            <!-- Sticky Top Header -->
            <header class="h-20 px-4 sm:px-8 bg-white/95 backdrop-blur-md border-b border-surface-border flex items-center justify-between sticky top-0 z-20 shrink-0">
                
                <!-- Left: Sidebar Toggle Button & Search -->
                <div class="flex items-center gap-3 sm:gap-4 flex-1 max-w-xl">
                    <button type="button" 
                            @click="if (window.innerWidth >= 1024) { toggleSidebar(); } else { mobileSidebarOpen = !mobileSidebarOpen; }"
                            class="w-10 h-10 rounded-xl border border-surface-border bg-canvas-base hover:bg-accent-100 text-charcoal-heading flex items-center justify-center transition-all shadow-sm shrink-0 cursor-pointer"
                            title="تبديل إظهار / إخفاء القائمة الجانبية">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                        </svg>
                    </button>

                    <form action="{{ route('admin.search') }}" method="GET" class="relative w-full max-w-md hidden sm:block">
                        <input type="text"
                               name="q"
                               value="{{ request('q') }}"
                               placeholder="ابحث عن منتجات، مقاسات، طلبات، فروع، عملاء..."
                               aria-label="بحث في لوحة التحكم"
                               class="w-full ps-10 pe-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal placeholder-charcoal-light focus:outline-none focus:border-primary-600 focus:bg-white transition-all">
                        <button type="submit"
                                aria-label="تنفيذ البحث"
                                class="absolute inset-y-0 start-0 flex items-center ps-3 text-charcoal-light hover:text-primary-600 cursor-pointer">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </button>
                    </form>
                </div>

                <!-- Right: Quick actions & Real-time Notifications -->
                <div class="flex items-center gap-2.5 sm:gap-3">
                    
                    <!-- Real-time AJAX Notification Bell -->
                    <x-admin.notification-bell />

                    <!-- Quick Create Universal Dropdown -->
                    <div class="relative" x-data="{ open: false }" @click.outside="open = false">
                        <button type="button" 
                                @click="open = !open" 
                                class="px-3.5 py-2 rounded-xl bg-primary-600 hover:bg-primary-800 text-white text-xs font-black shadow-md shadow-primary-900/15 transition-all flex items-center gap-1.5 cursor-pointer">
                            <svg class="w-4 h-4 transition-transform duration-200" :class="{ 'rotate-45': open }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
                            </svg>
                            <span class="hidden sm:inline">إنشاء جديد</span>
                            <svg class="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </button>

                        <div x-show="open" 
                             x-cloak
                             x-transition:enter="transition ease-out duration-150"
                             x-transition:enter-start="opacity-0 translate-y-1 scale-95"
                             x-transition:enter-end="opacity-100 translate-y-0 scale-100"
                             x-transition:leave="transition ease-in duration-100"
                             x-transition:leave-start="opacity-100 translate-y-0 scale-100"
                             x-transition:leave-end="opacity-0 translate-y-1 scale-95"
                             class="absolute end-0 mt-2 w-64 bg-white border border-surface-border rounded-2xl shadow-xl py-2 z-50 text-xs font-bold divide-y divide-surface-subtle">
                            
                            <div class="px-3 py-1.5 text-[10px] text-charcoal-muted font-bold uppercase tracking-wider">
                                اختصارات الإنشاء والإضافة
                            </div>

                            <div class="py-1">
                                <a href="{{ route('admin.orders.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-primary-800 bg-primary-50/50 hover:bg-primary-50 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                                    </span>
                                    <span>تسجيل طلب يدوي (واتساب / فرع)</span>
                                </a>
                                <a href="{{ route('admin.products.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                                    </span>
                                    <span>إضافة قطعة / منتج جديد</span>
                                </a>
                                <a href="{{ route('admin.categories.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"/></svg>
                                    </span>
                                    <span>إضافة قسم / تصنيف</span>
                                </a>
                                <a href="{{ route('deals.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    </span>
                                    <span>إضافة عرض وتخفيض</span>
                                </a>
                                <a href="{{ route('admin.bundles.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-secondary-50 text-secondary-600 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                                    </span>
                                    <span>إنشاء طقم مجمع (Bundle)</span>
                                </a>
                            </div>

                            <div class="py-1">
                                <a href="{{ route('admin.branches.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-secondary-50 text-secondary-600 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                                    </span>
                                    <span>إضافة فرع جديد</span>
                                </a>
                                <a href="{{ route('banners.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    </span>
                                    <span>إضافة بانر وإعلان</span>
                                </a>
                                <a href="{{ route('users.create') }}" class="flex items-center gap-2.5 px-3.5 py-2 text-charcoal hover:bg-canvas-base hover:text-primary-800 transition-colors">
                                    <span class="w-6 h-6 rounded-lg bg-canvas-subtle text-charcoal-heading flex items-center justify-center shrink-0">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                                    </span>
                                    <span>إنشاء حساب مشرف</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <a href="{{ route('site.home') }}" target="_blank" class="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-canvas-base hover:bg-accent-100 border border-surface-border text-xs font-bold text-charcoal-heading transition-colors">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                        </svg>
                        <span>معاينة المتجر</span>
                    </a>

                    <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-secondary-50 border border-secondary-200 text-secondary-800 font-bold text-xs">
                        <span class="w-2 h-2 rounded-full bg-secondary-500 animate-pulse"></span>
                        <span class="hidden md:inline">مدير المتجر</span>
                    </div>
                </div>

            </header>

            <!-- Page Body -->
            <main class="flex-1 p-4 sm:p-6 lg:p-8">
                @yield('content')
            </main>

        </div>

    </div>

    {{-- DELETE CONFIRMATION MODAL --}}
    <div id="deleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-200">
        <div class="relative w-full max-w-md bg-white border border-surface-border rounded-2xl shadow-2xl p-6 sm:p-7 text-center transform scale-95 transition-transform duration-200" id="deleteModalCard">
            <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary-50 border border-primary-200 text-primary-700 flex items-center justify-center text-3xl shadow-sm">
                <svg class="w-8 h-8 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
            </div>

            <h3 class="text-xl font-bold text-charcoal-heading mb-2" id="deleteModalTitle">
                تأكيد عملية الحذف
            </h3>
            <p class="text-xs sm:text-sm text-charcoal-muted mb-6 leading-relaxed" id="deleteModalMessage">
                هل أنت متأكد من رغبتك في حذف هذا العنصر؟ لن يمكنك التراجع عن هذه العملية لاحقاً.
            </p>

            <div class="flex items-center justify-center gap-3">
                <button type="button" onclick="closeDeleteModal()" class="px-5 py-2.5 rounded-xl border border-surface-border bg-canvas-base hover:bg-canvas-subtle text-charcoal-heading text-xs sm:text-sm font-bold transition-colors flex-1 cursor-pointer">
                    إلغاء
                </button>
                <button type="button" id="deleteModalConfirmBtn" class="px-5 py-2.5 rounded-xl bg-primary-700 hover:bg-primary-800 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors flex-1 cursor-pointer">
                    نعم، احذف
                </button>
            </div>
        </div>
    </div>

    {{-- TOASTER NOTIFICATIONS CONTAINER --}}
    <div id="toastContainer" class="fixed top-4 end-4 sm:top-6 sm:end-6 z-50 flex flex-col gap-3 w-[calc(100vw-2rem)] sm:w-full max-w-sm pointer-events-none">
        @if (session('success'))
            <div class="toast-item pointer-events-auto flex items-start gap-3 p-4 rounded-2xl bg-white border border-secondary-200 shadow-xl transition-opacity duration-300 transform translate-y-0 opacity-100">
                <div class="w-9 h-9 rounded-xl bg-secondary-50 text-secondary-600 flex items-center justify-center text-lg shrink-0 border border-secondary-200">
                    <svg class="w-5 h-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                </div>
                <div class="flex-1 min-w-0 pt-0.5">
                    <h5 class="text-xs font-bold text-charcoal-heading">تم بنجاح</h5>
                    <p class="text-xs text-charcoal-secondary mt-0.5 leading-relaxed">{{ session('success') }}</p>
                </div>
                <button type="button" onclick="this.closest('.toast-item').remove()" class="text-charcoal-light hover:text-charcoal-heading p-1" aria-label="إغلاق">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
        @endif

        @if (session('error'))
            <div class="toast-item pointer-events-auto flex items-start gap-3 p-4 rounded-2xl bg-white border border-primary-200 shadow-xl transition-opacity duration-300 transform translate-y-0 opacity-100">
                <div class="w-9 h-9 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center text-lg shrink-0 border border-primary-200">
                    <svg class="w-5 h-5 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </div>
                <div class="flex-1 min-w-0 pt-0.5">
                    <h5 class="text-xs font-bold text-primary-800">تنبيه خطأ</h5>
                    <p class="text-xs text-charcoal-secondary mt-0.5 leading-relaxed">{{ session('error') }}</p>
                </div>
                <button type="button" onclick="this.closest('.toast-item').remove()" class="text-charcoal-light hover:text-charcoal-heading p-1" aria-label="إغلاق">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
        @endif
    </div>

    <script>
        let pendingFormToSubmit = null;

        function showToast(message, type = 'success') {
            const container = document.getElementById('toastContainer');
            if (!container) return;

            const toast = document.createElement('div');
            toast.className = `toast-item pointer-events-auto flex items-start gap-3 p-4 rounded-2xl bg-white border shadow-xl transition-all duration-300 transform translate-y-2 opacity-0 ${
                type === 'success' ? 'border-secondary-200' : (type === 'error' ? 'border-primary-200' : 'border-surface-border')
            }`;

            const iconBg = type === 'success' ? 'bg-secondary-50 text-secondary-600 border-secondary-200' : (type === 'error' ? 'bg-primary-50 text-primary-700 border-primary-200' : 'bg-accent-50 text-accent-700 border-accent-200');
            const title = type === 'success' ? 'تم بنجاح' : (type === 'error' ? 'خطأ' : 'إشعار');

            toast.innerHTML = `
                <div class="w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center shrink-0 border">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                </div>
                <div class="flex-1 min-w-0 pt-0.5">
                    <h5 class="text-xs font-bold text-charcoal-heading">${title}</h5>
                    <p class="text-xs text-charcoal-secondary mt-0.5 leading-relaxed">${message}</p>
                </div>
                <button type="button" onclick="this.closest('.toast-item').remove()" class="text-charcoal-light hover:text-charcoal-heading p-1" aria-label="إغلاق">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            `;

            container.appendChild(toast);

            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-2', 'opacity-0');
                toast.classList.add('translate-y-0', 'opacity-100');
            });

            setTimeout(() => {
                toast.classList.add('opacity-0', '-translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 4000);
        }

        document.addEventListener('DOMContentLoaded', () => {
            const existingToasts = document.querySelectorAll('.toast-item');
            existingToasts.forEach((toast) => {
                setTimeout(() => {
                    toast.classList.add('opacity-0', '-translate-y-2');
                    setTimeout(() => toast.remove(), 300);
                }, 4500);
            });
        });

        function openDeleteModal(form, message = null) {
            pendingFormToSubmit = form;
            const modal = document.getElementById('deleteModal');
            const modalMsg = document.getElementById('deleteModalMessage');
            const card = document.getElementById('deleteModalCard');

            if (message && modalMsg) {
                modalMsg.innerText = message;
            } else if (modalMsg) {
                modalMsg.innerText = 'هل أنت متأكد من رغبتك في حذف هذا العنصر؟ لن يمكنك التراجع عن هذه العملية لاحقاً.';
            }

            modal.classList.remove('opacity-0', 'pointer-events-none');
            modal.classList.add('opacity-100', 'pointer-events-auto');
            card.classList.remove('scale-95');
            card.classList.add('scale-100');
        }

        function closeDeleteModal() {
            const modal = document.getElementById('deleteModal');
            const card = document.getElementById('deleteModalCard');
            modal.classList.remove('opacity-100', 'pointer-events-auto');
            modal.classList.add('opacity-0', 'pointer-events-none');
            card.classList.remove('scale-100');
            card.classList.add('scale-95');
            pendingFormToSubmit = null;
        }

        document.getElementById('deleteModalConfirmBtn')?.addEventListener('click', () => {
            if (pendingFormToSubmit) {
                pendingFormToSubmit.dataset.confirmed = "true";
                pendingFormToSubmit.submit();
            }
            closeDeleteModal();
        });

        document.addEventListener('submit', function(e) {
            const form = e.target;
            const isDelete = form.querySelector('input[name="_method"][value="DELETE"]') || form.hasAttribute('data-confirm');
            
            if (!isDelete || form.dataset.confirmed === "true") {
                return;
            }

            e.preventDefault();
            e.stopPropagation();

            const customMessage = form.getAttribute('data-confirm-message') || null;
            openDeleteModal(form, customMessage);
        }, true);

        // Client-side file size guard to prevent silent server post_max_size failures
        document.addEventListener('change', function(e) {
            const input = e.target;
            if (!input || input.tagName !== 'INPUT' || input.type !== 'file' || !input.files || !input.files.length) {
                return;
            }
            const maxMb = parseFloat(input.dataset.maxMb || '5');
            const maxBytes = maxMb * 1024 * 1024;
            for (const file of input.files) {
                if (file.size > maxBytes) {
                    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
                    const msg = `حجم الملف "${file.name}" (${sizeMb} ميجابايت) يتجاوز الحد الأقصى المسموح (${maxMb} ميجابايت). يرجى اختيار صورة أصغر.`;
                    if (window.toastr) {
                        toastr.error(msg);
                    } else {
                        alert(msg);
                    }
                    input.value = '';
                    break;
                }
            }
        });
    </script>

    @stack('scripts')
</body>
</html>
