@php
    $siteName = settings('site_name', 'سَديم للأزياء');
    $primaryBanner = $banners->first();
    $heroVisual = $primaryBanner?->image_url ?? asset('assets/fashion/hero-editorial.png');
    $dealProducts = $deals->map(static fn ($deal) => $deal->product)->filter()->take(4);
    $showcaseProducts = $featuredProducts->isNotEmpty() ? $featuredProducts : $latestProducts->take(4);
    $collectionsList = $collections ?? collect();
    $heroHighlightCard = $heroCards->first();
@endphp

<div class="bg-canvas-base min-h-screen overflow-x-clip" dir="rtl">

    {{-- 1. 3D Editorial Hero Stage with Interactive WebGL Sculpture --}}
    <section class="relative border-b border-surface-border bg-white overflow-hidden">
        {{-- Soft Warm Architectural Wash --}}
        <div class="absolute inset-0 bg-gradient-to-l from-white via-white/85 to-transparent pointer-events-none z-0"></div>

        {{-- Ambient Three.js WebGL Sculpture Layer (above background wash, behind content) --}}
        <div data-hero-canvas-3d
             class="hidden md:block absolute inset-y-0 end-0 w-full lg:w-[58%] opacity-90 pointer-events-none z-[1]"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                {{-- Editorial Text Column --}}
                <div class="lg:col-span-6 space-y-6">
                    <div data-hero-stagger
                         class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-canvas-subtle border border-surface-border text-xs font-bold text-primary-700">
                        <span class="w-2 h-2 rounded-full bg-primary-600 animate-pulse"></span>
                        <span>إصدار {{ $siteName }} · صيف وخريف 2026</span>
                    </div>

                    <h1 data-hero-stagger
                        class="text-3xl sm:text-4xl lg:text-5xl font-black text-charcoal-heading leading-[1.2] tracking-tight">
                        {{ $primaryBanner?->title ?: 'تفاصيل هادئة وأقمشة مصممة لترافق يومك بأناقة' }}
                    </h1>

                    <p data-hero-stagger
                       class="text-sm sm:text-base text-charcoal-muted leading-relaxed max-w-xl">
                        {{ $primaryBanner?->description ?: 'تشكيلة متكاملة من الأزياء الرجالية والحريمي والأطفال من سَديم، بخامات قطنية وكتانية مختارة بعناية ودليل مقاسات دقيق يضمن لك القصة المثالية.' }}
                    </p>

                    <div data-hero-stagger class="flex flex-wrap items-center gap-3 pt-1">
                        <a href="{{ $primaryBanner?->url ?: route('shop') }}"
                           class="px-7 py-3.5 min-h-[46px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2">
                            <span>تسوق التشكيلة الآن</span>
                            <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </a>

                        <a href="{{ route('lookbook.index') }}"
                           class="px-6 py-3.5 min-h-[46px] rounded-xl border border-surface-border bg-canvas-base hover:bg-charcoal-heading hover:text-white hover:border-charcoal-heading text-charcoal-heading text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center">
                            استكشف اللوك بوك
                        </a>
                    </div>

                    {{-- Quick Trust Metrics --}}
                    <div data-hero-stagger class="grid grid-cols-3 gap-4 pt-5 border-t border-surface-border">
                        <div>
                            <div class="text-lg sm:text-xl font-black text-charcoal-heading tabular-nums">+500</div>
                            <div class="text-[11px] text-charcoal-muted">تصميم وموديل</div>
                        </div>
                        <div>
                            <div class="text-lg sm:text-xl font-black text-charcoal-heading tabular-nums">100%</div>
                            <div class="text-[11px] text-charcoal-muted">خامات معتمدة</div>
                        </div>
                        <div>
                            <div class="text-lg sm:text-xl font-black text-charcoal-heading tabular-nums">14 يوم</div>
                            <div class="text-[11px] text-charcoal-muted">استبدال واسترجاع</div>
                        </div>
                    </div>
                </div>

                {{-- Layered 3D Visual Stage --}}
                <div class="lg:col-span-6 relative scene-3d" data-hero-stage>
                    <div data-hero-stagger
                         data-tilt-3d
                         data-tilt-max="7"
                         class="card-3d card-3d-glare relative rounded-3xl bg-canvas-subtle border border-surface-border shadow-xl p-2 sm:p-3">
                        <div class="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] rounded-2xl overflow-hidden bg-charcoal-heading">
                            <img src="{{ $heroVisual }}"
                                 alt="{{ $siteName }}"
                                 class="w-full h-full object-cover object-center">
                            <div class="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-charcoal-heading/90 via-charcoal-heading/35 to-transparent text-white">
                                <div class="text-[11px] font-bold text-accent-300">مختارات سَديم أتيليه</div>
                                <div class="text-sm sm:text-base font-bold mt-0.5">قصّات عصرية بألوان دافئة متناغمة</div>
                            </div>
                        </div>

                        {{-- Floating 3D Season Badge --}}
                        <div data-depth-z="44"
                             class="layer-z-3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-surface-border shadow-lg absolute top-5 start-5 pointer-events-none">
                            <span class="w-2 h-2 rounded-full bg-primary-600"></span>
                            <span class="text-[11px] font-black text-charcoal-heading tracking-wide">SADEEM ATELIER</span>
                        </div>

                        {{-- Floating 3D Spotlight Mini-Card --}}
                        @if($heroHighlightCard)
                            <a href="{{ $heroHighlightCard->url ?: route('shop') }}"
                               data-depth-z="32"
                               class="layer-z-2 hidden sm:flex items-center gap-3 p-2.5 pe-4 rounded-2xl bg-white/95 backdrop-blur-md border border-surface-border hover:border-primary-500 shadow-xl absolute bottom-5 end-5 max-w-[235px] transition-colors">
                                <img src="{{ $heroHighlightCard->image_url }}"
                                     alt="{{ $heroHighlightCard->title }}"
                                     class="w-12 h-14 rounded-xl object-cover shrink-0 border border-surface-border">
                                <div class="min-w-0">
                                    <span class="text-[10px] font-bold text-primary-700 block">{{ $heroHighlightCard->badge_text ?: 'تشكيلة مميزة' }}</span>
                                    <span class="text-xs font-black text-charcoal-heading truncate block">{{ $heroHighlightCard->title }}</span>
                                    <span class="text-[10px] text-charcoal-muted truncate block">{{ $heroHighlightCard->link_text ?: 'اكتشف الآن' }}</span>
                                </div>
                            </a>
                        @endif
                    </div>

                    @if($heroCards->count() > 1)
                        <div class="hidden sm:grid grid-cols-2 gap-3 mt-4">
                            @foreach($heroCards->slice(1, 2) as $card)
                                <a href="{{ $card->url ?: route('shop') }}"
                                   data-tilt-3d
                                   data-tilt-max="5"
                                   class="card-3d p-3.5 rounded-2xl bg-canvas-base border border-surface-border hover:border-primary-400 transition-colors flex items-center gap-3">
                                    <img src="{{ $card->image_url }}"
                                         alt="{{ $card->title }}"
                                         loading="lazy"
                                         class="w-11 h-11 rounded-xl object-cover border border-surface-border shrink-0">
                                    <div class="min-w-0 flex-1">
                                        <span class="text-[10px] font-bold text-primary-700 block">{{ $card->badge_text ?: 'إصدار خاص' }}</span>
                                        <span class="text-xs font-bold text-charcoal-heading truncate block">{{ $card->title }}</span>
                                    </div>
                                    <svg class="w-4 h-4 text-charcoal-muted shrink-0 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                    </svg>
                                </a>
                            @endforeach
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </section>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16">

        {{-- 2. 4-Column 3D Sections Showcase (Men / Women / Kids / Accessories) --}}
        @if($sections->isNotEmpty() || $categories->isNotEmpty())
            <section data-reveal-3d class="space-y-6 scene-3d">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                        <span class="text-xs font-bold text-primary-600">تصفح حسب القسم</span>
                        <h2 class="text-2xl sm:text-3xl font-black text-charcoal-heading mt-0.5">الأقسام الرئيسية</h2>
                    </div>
                    <a href="{{ route('categories.index') }}"
                       class="text-xs font-bold text-charcoal-heading hover:text-primary-700 inline-flex items-center gap-1 min-h-[36px]">
                        <span>عرض كافة التصنيفات</span>
                        <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                        </svg>
                    </a>
                </div>

                <div data-fashion-grid class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    @if($sections->isNotEmpty())
                        @foreach($sections->take(4) as $section)
                            <a data-fashion-card
                               data-tilt-3d
                               data-tilt-max="8"
                               href="{{ route('shop', ['section_id' => $section->id]) }}"
                               class="card-3d card-3d-glare group relative aspect-[3/4] rounded-2xl bg-charcoal-heading border border-surface-border shadow-md">
                                <div class="absolute inset-0 rounded-2xl overflow-hidden">
                                    @if($section->image_url)
                                        <img src="{{ $section->image_url }}"
                                             alt="{{ $section->name }}"
                                             loading="lazy"
                                             class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                    @endif
                                    <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/90 via-charcoal-heading/25 to-transparent"></div>
                                </div>
                                <div data-depth-z="24"
                                     class="layer-z-2 relative z-10 h-full flex flex-col justify-end p-4 sm:p-5 text-white space-y-1">
                                    <div class="flex items-center justify-between gap-2">
                                        <h3 class="text-base sm:text-lg font-black text-white">{{ $section->name }}</h3>
                                        <span class="w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-600 transition-colors shrink-0">
                                            <svg class="w-3.5 h-3.5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                            </svg>
                                        </span>
                                    </div>
                                    @if($section->description)
                                        <p class="text-[11px] text-canvas-subtle line-clamp-1">{{ $section->description }}</p>
                                    @endif
                                </div>
                            </a>
                        @endforeach
                    @else
                        @foreach($categories->take(4) as $cat)
                            <a data-fashion-card
                               data-tilt-3d
                               data-tilt-max="8"
                               href="{{ route('category.product', $cat->id) }}"
                               class="card-3d card-3d-glare group relative aspect-[3/4] rounded-2xl bg-charcoal-heading border border-surface-border shadow-md">
                                <div class="absolute inset-0 rounded-2xl overflow-hidden">
                                    @if($cat->image_url)
                                        <img src="{{ $cat->image_url }}"
                                             alt="{{ $cat->name }}"
                                             loading="lazy"
                                             class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                    @endif
                                    <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/90 via-charcoal-heading/25 to-transparent"></div>
                                </div>
                                <div data-depth-z="24"
                                     class="layer-z-2 relative z-10 h-full flex flex-col justify-end p-4 sm:p-5 text-white">
                                    <h3 class="text-base sm:text-lg font-black text-white">{{ $cat->name }}</h3>
                                </div>
                            </a>
                        @endforeach
                    @endif
                </div>
            </section>
        @endif

        {{-- 3. New Arrivals Horizontal Snap-Scroll Strip --}}
        @if($latestProducts->isNotEmpty())
            <section data-reveal-3d
                     class="space-y-6 scene-3d"
                     x-data="{
                         scrollTrack(dir) {
                             const el = this.$refs.arrivalsTrack;
                             if (el) el.scrollBy({ left: dir * 320, behavior: 'smooth' });
                         }
                     }">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">إضافات هذا الأسبوع</span>
                        <h2 class="text-2xl sm:text-3xl font-black text-charcoal-heading mt-0.5">وصل حديثاً</h2>
                    </div>

                    <div class="flex items-center gap-2">
                        <button type="button" @click="scrollTrack(1)"
                                class="w-11 h-11 rounded-xl border border-surface-border bg-white hover:bg-canvas-subtle text-charcoal-heading flex items-center justify-center cursor-pointer transition-colors"
                                aria-label="السابق">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                            </svg>
                        </button>
                        <button type="button" @click="scrollTrack(-1)"
                                class="w-11 h-11 rounded-xl border border-surface-border bg-white hover:bg-canvas-subtle text-charcoal-heading flex items-center justify-center cursor-pointer transition-colors"
                                aria-label="التالي">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                            </svg>
                        </button>
                        <a href="{{ route('shop', ['sort' => 'latest']) }}"
                           class="hidden sm:inline-flex items-center px-4 min-h-[36px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors">
                            كل الجديد
                        </a>
                    </div>
                </div>

                <div x-ref="arrivalsTrack"
                     data-fashion-grid
                     class="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar">
                    @foreach($latestProducts as $product)
                        <div class="w-[72%] sm:w-[44%] md:w-[31%] lg:w-[23.5%] shrink-0 snap-start">
                            <x-storefront.ui.product-card :product="$product" />
                        </div>
                    @endforeach
                </div>
            </section>
        @endif

        {{-- 4. Interactive Shop-the-Look Editorial Contrast Block --}}
        <section data-reveal-3d
                 class="rounded-3xl bg-charcoal-heading text-canvas-base overflow-hidden border border-charcoal-heading shadow-xl scene-3d">
            @if(! empty($featuredLookbook) && $featuredLookbook->items->isNotEmpty())
                <div class="grid grid-cols-1 lg:grid-cols-12 items-center">
                    {{-- Lookbook 3D Visual Frame --}}
                    <div class="lg:col-span-6 p-6 sm:p-8 lg:p-10">
                        <a href="{{ route('lookbook.show', $featuredLookbook->slug) }}"
                           data-tilt-3d
                           data-tilt-max="6"
                           class="card-3d card-3d-glare block relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] rounded-2xl border border-white/15 shadow-2xl">
                            <div class="absolute inset-0 rounded-2xl overflow-hidden">
                                @if($featuredLookbook->image_url)
                                    <img src="{{ $featuredLookbook->image_url }}"
                                         alt="{{ $featuredLookbook->title }}"
                                         loading="lazy"
                                         class="w-full h-full object-cover">
                                @endif
                                <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/85 via-transparent to-transparent"></div>
                            </div>
                            <div data-depth-z="30"
                                 class="layer-z-2 relative z-10 inline-block m-4 px-3 py-1.5 rounded-full bg-white/95 text-charcoal-heading text-[11px] font-black shadow-md">
                                إطلالة متكاملة · {{ $featuredLookbook->items->count() }} قطع
                            </div>
                        </a>
                    </div>

                    {{-- Interactive Outfit Breakdown --}}
                    <div class="lg:col-span-6 p-6 sm:p-8 lg:p-12 space-y-6">
                        <div class="space-y-3">
                            <span class="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold">
                                {{ $featuredLookbook->collection?->season ?: 'إطلالة الموسم' }}
                            </span>
                            <h2 class="text-2xl sm:text-4xl font-black text-white leading-snug">
                                {{ $featuredLookbook->title }}
                            </h2>
                            @if($featuredLookbook->subtitle)
                                <p class="text-xs sm:text-sm text-accent-200 leading-relaxed max-w-lg">
                                    {{ $featuredLookbook->subtitle }}
                                </p>
                            @endif
                        </div>

                        <div class="space-y-2.5">
                            @foreach($featuredLookbook->items->take(3) as $item)
                                @if($item->product)
                                    <a href="{{ route('product.show', $item->product->slug ?: $item->product->id) }}"
                                       class="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                                        <img src="{{ $item->product->image_url ?? asset('assets/fashion/product-linen-shirt.png') }}"
                                             alt="{{ $item->product->name }}"
                                             loading="lazy"
                                             class="w-12 h-14 rounded-xl object-cover border border-white/15 shrink-0">
                                        <div class="min-w-0 flex-1">
                                            <span class="text-[10px] font-bold text-accent-300 block">{{ $item->note ?: ($item->product->brand?->name ?? 'سَديم') }}</span>
                                            <span class="text-xs sm:text-sm font-bold text-white truncate block group-hover:text-accent-200 transition-colors">{{ $item->product->name }}</span>
                                        </div>
                                        <div class="text-xs sm:text-sm font-black text-accent-300 tabular-nums shrink-0">
                                            {{ number_format((float) ($item->product->final_price ?? $item->product->price), 0) }} ج.م
                                        </div>
                                    </a>
                                @endif
                            @endforeach
                        </div>

                        <div class="flex flex-wrap gap-3 pt-1">
                            <a href="{{ route('lookbook.show', $featuredLookbook->slug) }}"
                               class="px-7 py-3.5 min-h-[44px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors shadow-md">
                                اشترِ اللوك كامل
                            </a>
                            <a href="{{ route('lookbook.index') }}"
                               class="px-6 py-3.5 min-h-[44px] rounded-xl border border-accent-300/40 text-accent-200 hover:bg-white/10 text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                كل الإطلالات
                            </a>
                        </div>
                    </div>
                </div>
            @else
                <div class="grid grid-cols-1 lg:grid-cols-12 items-center">
                    <div class="lg:col-span-6 p-7 sm:p-10 lg:p-14 space-y-5">
                        <span class="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold">
                            كولكشن الموسم وعروض خاصة
                        </span>
                        <h2 class="text-2xl sm:text-4xl font-black text-white leading-snug">
                            قطع مختارة بعناية وتنسيقات جاهزة لكل مناسبة
                        </h2>
                        <p class="text-xs sm:text-sm text-accent-200 leading-relaxed max-w-lg">
                            اكتشف تنسيقاتنا الموسمية بأقمشة طبيعية مريحة وألوان متدرجة من درجات الرمال والتيراكوتا والزيتوني لتكمل خزانتك بلمسة مميزة.
                        </p>
                        <div class="flex flex-wrap gap-3 pt-2">
                            <a href="{{ route('shop', ['featured' => 1]) }}"
                               class="px-6 py-3 min-h-[42px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                تصفح المختارات
                            </a>
                            <a href="{{ route('offers.index') }}"
                               class="px-6 py-3 min-h-[42px] rounded-xl border border-accent-300/40 text-accent-200 hover:bg-white/10 text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                العروض والباقات
                            </a>
                        </div>
                    </div>

                    <div class="lg:col-span-6 bg-white/5 p-6 sm:p-8">
                        @if($dealProducts->isNotEmpty())
                            <div class="grid grid-cols-2 gap-3 sm:gap-4">
                                @foreach($dealProducts->take(2) as $dealProduct)
                                    <x-storefront.ui.product-card :product="$dealProduct" />
                                @endforeach
                            </div>
                        @else
                            <div class="p-8 rounded-2xl border border-white/15 text-center space-y-2">
                                <div class="text-lg font-bold text-white">تشكيلة سَديم الدائمة</div>
                                <p class="text-xs text-accent-200">تصاميم أساسية متجددة على مدار العام بجودة عالية.</p>
                            </div>
                        @endif
                    </div>
                </div>
            @endif
        </section>

        {{-- 5. Seasonal Collections 2-Column 3D Split Cards --}}
        @if($collectionsList->isNotEmpty())
            <section data-reveal-3d class="space-y-6 scene-3d">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">إصدارات محدودة</span>
                        <h2 class="text-2xl sm:text-3xl font-black text-charcoal-heading mt-0.5">كولكشن الموسم</h2>
                    </div>
                    <a href="{{ route('collections.index') }}"
                       class="px-4 py-2 min-h-[36px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center">
                        كل الكولكشنز
                    </a>
                </div>

                <div data-fashion-grid class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    @foreach($collectionsList->take(2) as $collection)
                        <a data-fashion-card
                           data-tilt-3d
                           data-tilt-max="6"
                           href="{{ route('collections.show', $collection->slug) }}"
                           class="card-3d card-3d-glare group relative aspect-[16/10] rounded-3xl bg-charcoal-heading border border-surface-border shadow-md">
                            <div class="absolute inset-0 rounded-3xl overflow-hidden">
                                @if($collection->image_url)
                                    <img src="{{ $collection->image_url }}"
                                         alt="{{ $collection->name }}"
                                         loading="lazy"
                                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                @endif
                                <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/90 via-charcoal-heading/30 to-transparent"></div>
                            </div>
                            <div data-depth-z="28"
                                 class="layer-z-2 relative z-10 h-full p-6 sm:p-7 text-white flex items-end justify-between gap-4">
                                <div class="space-y-1.5">
                                    <span class="inline-block px-2.5 py-0.5 rounded-full bg-primary-600/90 text-white text-[10px] font-bold">
                                        {{ $collection->season ?: 'إصدار سَديم' }}
                                    </span>
                                    <h3 class="text-xl sm:text-2xl font-black text-white">{{ $collection->name }}</h3>
                                    @if($collection->description)
                                        <p class="text-xs text-canvas-subtle line-clamp-1 max-w-md">{{ $collection->description }}</p>
                                    @endif
                                </div>
                                <span class="w-10 h-10 rounded-full bg-white text-charcoal-heading flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors shadow-md">
                                    <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                    </svg>
                                </span>
                            </div>
                        </a>
                    @endforeach
                </div>
            </section>
        @endif

        {{-- 6. Featured / Best Sellers 4-Column Grid --}}
        @if($showcaseProducts->isNotEmpty())
            <section data-reveal-3d class="space-y-6 scene-3d">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">الأكثر طلباً</span>
                        <h2 class="text-2xl sm:text-3xl font-black text-charcoal-heading mt-0.5">اختيارات العملاء المفضلة</h2>
                    </div>
                    <a href="{{ route('shop') }}"
                       class="px-4 py-2 min-h-[36px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center">
                        تسوق المزيد
                    </a>
                </div>

                <div data-fashion-grid class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    @foreach($showcaseProducts->take(4) as $product)
                        <x-storefront.ui.product-card :product="$product" />
                    @endforeach
                </div>
            </section>
        @endif

        {{-- 7. Selected Brands Marquee & Craftsmanship Pillar Strip --}}
        <div class="space-y-6">
            @if($brands->isNotEmpty())
                <section data-reveal-3d class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 space-y-5 overflow-hidden shadow-xs">
                    <div class="flex items-center justify-between gap-4">
                        <div>
                            <span class="text-xs font-bold text-primary-600">شركاء الأناقة</span>
                            <h2 class="text-xl sm:text-2xl font-black text-charcoal-heading">ماركات مختارة</h2>
                        </div>
                        <a href="{{ route('brands.index') }}"
                           class="text-xs font-bold text-primary-700 hover:underline min-h-[36px] inline-flex items-center">
                            استعراض كل الماركات
                        </a>
                    </div>

                    <div class="overflow-hidden">
                        <div data-marquee-track class="flex items-center gap-4 w-max">
                            @foreach($brands as $brand)
                                <a href="{{ route('shop', ['brand_id' => $brand->id]) }}"
                                   class="px-5 py-3 min-h-[54px] rounded-xl border border-surface-border bg-canvas-base hover:border-primary-500 transition-colors inline-flex items-center gap-3 shrink-0">
                                    @if($brand->image_url)
                                        <img src="{{ $brand->image_url }}"
                                             alt="{{ $brand->name }}"
                                             loading="lazy"
                                             class="w-8 h-8 object-cover rounded-lg border border-surface-border shrink-0">
                                    @endif
                                    <span class="text-xs sm:text-sm font-bold text-charcoal-heading whitespace-nowrap">{{ $brand->name }}</span>
                                </a>
                            @endforeach
                        </div>
                    </div>
                </section>
            @endif

            <section data-reveal-3d class="bg-white border border-surface-border rounded-2xl overflow-hidden shadow-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-surface-border">
                    <div class="p-6 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">01</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">خامات طبيعية منتقاة</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">قطن مصري وكتان عالي الجودة لراحة تدوم طوال اليوم.</p>
                    </div>
                    <div class="p-6 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">02</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">دليل مقاسات دقيق</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">جداول قياس واضحة بالسنتيمتر وتقييمات حقيقية للمقاس.</p>
                    </div>
                    <div class="p-6 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">03</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">استبدال واسترجاع مرن</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">تبديل المقاس أو اللون بسهولة خلال 14 يوماً من الاستلام.</p>
                    </div>
                    <div class="p-6 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">04</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">توصيل سريع وآمن</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">شحن لجميع المحافظات مع متابعة فورية لحالة الطلب.</p>
                    </div>
                </div>
            </section>
        </div>

        {{-- 8. Showrooms & Branches Strip --}}
        @if($branches->isNotEmpty())
            <section data-reveal-3d class="space-y-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-xl font-black text-charcoal-heading">فروعنا ومعارضنا</h2>
                    <a href="{{ route('branches.index') }}"
                       class="text-xs font-bold text-primary-700 hover:underline min-h-[36px] inline-flex items-center">
                        تفاصيل الفروع
                    </a>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    @foreach($branches->take(3) as $branch)
                        <div class="p-5 rounded-2xl bg-white border border-surface-border space-y-2 shadow-2xs">
                            <h3 class="text-sm font-bold text-charcoal-heading">{{ $branch->name }}</h3>
                            @if($branch->address)
                                <p class="text-xs text-charcoal-muted">{{ $branch->address }}</p>
                            @endif
                            @if($branch->working_hours)
                                @php
                                    $wh = $branch->working_hours;
                                    $whText = is_array($wh)
                                        ? trim(implode(' · ', array_filter([
                                            !empty($wh['days']) ? $wh['days'] : null,
                                            (!empty($wh['from']) || !empty($wh['to'])) ? trim(($wh['from'] ?? '') . ' - ' . ($wh['to'] ?? ''), ' -') : null,
                                        ])))
                                        : (string) $wh;
                                @endphp
                                @if($whText !== '')
                                    <div class="text-[11px] font-bold text-secondary-700">{{ $whText }}</div>
                                @endif
                            @endif
                        </div>
                    @endforeach
                </div>
            </section>
        @endif
    </div>
</div>
