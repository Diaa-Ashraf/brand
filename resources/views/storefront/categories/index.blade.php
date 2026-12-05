{{-- resources/views/storefront/categories/index.blade.php --}}
@extends('layouts.storefront')

@section('title', 'أقسام الأزياء | ' . settings('site_name', 'حورس للأزياء'))

@section('content')
<div class="py-8 sm:py-12 bg-canvas-base min-h-screen">
    <div class="container mx-auto px-4 space-y-8">
        
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-charcoal-muted">
            <a href="{{ route('site.home') }}" class="hover:text-primary-800 transition-colors">الرئيسية</a>
            <span>/</span>
            <span class="text-charcoal-heading font-bold">أقسام المتجر</span>
        </nav>

        <!-- Atelier Header Section -->
        <div class="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-charcoal-heading text-white p-6 sm:p-10 shadow-md border border-surface-border">
            <div class="relative z-10 max-w-2xl space-y-3">
                <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-accent-300 text-charcoal-heading shadow-xs">
                    <span>تشكيلة أزياء متكاملة لكل الفصول</span>
                </span>
                <h1 class="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
                    أقسام {{ settings('site_name', 'حورس للأزياء') }}
                </h1>
                <p class="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
                    تصفح جميع أقسام الملابس الرجالي والحريمي والأطفال والإكسسوارات بخامات طبيعية وقصّات عصرية ومقاسات متنوعة.
                </p>
            </div>
        </div>

        <!-- Categories Visual Luxury Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            @forelse($categories as $category)
                <a href="{{ route('category.product', $category->id) }}" 
                   class="group relative block rounded-2xl sm:rounded-3xl overflow-hidden bg-charcoal-heading border border-surface-border hover:border-primary-500 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5">
                    
                    <!-- Card Media Container -->
                    <div class="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-gray-950">
                        @php
                            $catImage = $category->image_url;
                            if (empty($catImage)) {
                                $defaultPath = method_exists($category, 'getDefaultImageForCategory') ? $category->getDefaultImageForCategory() : null;
                                $catImage = asset($defaultPath ?: 'assets/site/img/horus-product-placeholder.svg');
                            }
                        @endphp
                        <img src="{{ $catImage }}" 
                             alt="{{ $category->name }}" 
                             loading="lazy" 
                             class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out">

                        <!-- Cinematic Dark Gradient Overlay for optimal contrast -->
                        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 group-hover:from-black/95 transition-colors"></div>

                        <!-- Top Meta (Item Count Badge & Hover Arrow) -->
                        <div class="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                            <span class="inline-block px-2.5 py-1 rounded-full text-[10px] font-black bg-white/20 backdrop-blur-md text-white border border-white/20 shadow-xs">
                                {{ $category->products_count ?? 0 }} صنف
                            </span>
                            <span class="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md text-accent-300 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all">
                                ←
                            </span>
                        </div>

                        <!-- Bottom Content (Category Title & Action Prompt) -->
                        <div class="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 text-start space-y-1">
                            <h3 class="font-black text-sm sm:text-base text-white group-hover:text-accent-300 transition-colors line-clamp-1 leading-snug">
                                {{ $category->name }}
                            </h3>
                            <div class="flex items-center gap-1.5 text-[11px] text-gray-300 font-bold group-hover:text-white transition-colors">
                                <span>تصفح المنتجات والأسعار</span>
                                <span class="text-accent-400 text-xs">←</span>
                            </div>
                        </div>
                    </div>
                </a>
            @empty
                <div class="col-span-full py-20 text-center bg-white rounded-3xl border border-surface-border shadow-sm p-8 space-y-3">
                    <div class="w-12 h-12 rounded-2xl bg-primary-50 text-primary-700 flex items-center justify-center mx-auto">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
                        </svg>
                    </div>
                    <h3 class="font-bold text-lg text-charcoal-heading">لا توجد أقسام مسجلة حالياً</h3>
                    <p class="text-xs text-charcoal-muted">يمكنك زيارة المتجر الرئيسي لرؤية جميع المنتجات المتاحة.</p>
                    <div class="pt-2">
                        <a href="{{ route('site.products') }}" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-800 hover:bg-primary-900 text-white font-bold text-xs transition-colors">
                            <span>تصفح جميع المنتجات</span>
                            <span>←</span>
                        </a>
                    </div>
                </div>
            @endforelse
        </div>

        @if($categories->hasPages())
        <div class="pt-6 flex justify-center">
            {{ $categories->links() }}
        </div>
        @endif

    </div>
</div>
@endsection
