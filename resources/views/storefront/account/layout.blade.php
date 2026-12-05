{{-- resources/views/storefront/account/layout.blade.php --}}
@extends('layouts.storefront')

@section('content')
<div class="py-8 bg-canvas-base min-h-screen">
 <div class="container mx-auto px-4 space-y-6">
 
 <!-- Breadcrumbs -->
 <nav class="flex items-center gap-2 text-xs text-charcoal-muted">
 <a href="{{ route('site.home') }}" class="hover:text-primary-800 transition-colors">الرئيسية</a>
 <span>/</span>
 <span class="text-charcoal-heading font-bold">حسابي</span>
 <span>/</span>
 <span class="text-primary-800">@yield('page_title', 'الملف الشخصي')</span>
 </nav>

 <!-- Main Account Grid -->
 <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
 
 <!-- Sidebar Navigation -->
 <aside class="lg:col-span-4 space-y-4">
 <div class="bg-white rounded-3xl p-6 border border-cream shadow-sm space-y-5">
 
 <!-- User Avatar & Quick Info -->
 <div class="flex items-center gap-3.5 border-b border-cream pb-4">
 <div class="w-12 h-12 rounded-2xl bg-primary-100 text-primary-800 text-lg font-black flex items-center justify-center border border-primary-200 shrink-0">
 {{ mb_substr(auth()->user()->name, 0, 1) }}
 </div>
 <div class="min-w-0">
 <h2 class="font-bold text-sm text-charcoal-heading truncate">{{ auth()->user()->name }}</h2>
 <p class="text-xs text-charcoal-muted font-mono truncate" dir="ltr">{{ auth()->user()->phone }}</p>
 </div>
 </div>

 <!-- Nav Links -->
 <nav class="space-y-1.5 text-xs font-bold">
 <a href="{{ route('account.profile') }}" 
 class="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all {{ request()->routeIs('account.profile') ? 'bg-primary-800 text-white shadow-sm' : 'text-charcoal hover:bg-canvas-base' }}">
 <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
 </svg>
 <span>البيانات الشخصية</span>
 </a>

 <a href="{{ route('account.addresses') }}" 
 class="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all {{ request()->routeIs('account.addresses') ? 'bg-primary-800 text-white shadow-sm' : 'text-charcoal hover:bg-canvas-base' }}">
 <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
 </svg>
 <span>العناوين المحفوظة</span>
 </a>

 <a href="{{ route('account.orders') }}" 
 class="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all {{ request()->routeIs('account.orders*') ? 'bg-primary-800 text-white shadow-sm' : 'text-charcoal hover:bg-canvas-base' }}">
 <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
 </svg>
 <span>سجل طلباتي</span>
 </a>

 <a href="{{ route('account.returns.index') }}" 
 class="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all {{ request()->routeIs('account.returns*') ? 'bg-primary-800 text-white shadow-sm' : 'text-charcoal hover:bg-canvas-base' }}">
 <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/>
 </svg>
 <span>الاستبدال والاسترجاع</span>
 </a>

 <div class="pt-2 border-t border-cream">
 <form action="{{ route('logout') }}" method="POST">
 @csrf
 <button type="submit" 
 class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-rose-600 hover:bg-rose-50 transition-colors text-start cursor-pointer">
 <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
 </svg>
 <span>تسجيل الخروج</span>
 </button>
 </form>
 </div>
 </nav>

 </div>
 </aside>

 <!-- Main Content Area -->
 <div class="lg:col-span-8">
 @yield('account_content')
 </div>

 </div>

 </div>
</div>
@endsection
