@php
    $siteName = settings('site_name', 'سَديم للأزياء');
    $primaryBanner = $banners->first();
    $dealProducts = $deals->map(static fn ($deal) => $deal->product)->filter()->take(4);
    $showcaseProducts = $featuredProducts->isNotEmpty() ? $featuredProducts : $latestProducts->take(4);
    $collectionsList = $collections ?? collect();
    $heroFeatureProduct = $showcaseProducts->first() ?? $latestProducts->first();
    $secondProduct = $showcaseProducts->get(1) ?? $latestProducts->get(1) ?? $heroFeatureProduct;
    $thirdProduct = $showcaseProducts->get(2) ?? $latestProducts->get(2) ?? $heroFeatureProduct;

    $boutiqueModels = [
        [
            'num' => '01',
            'category' => 'tops',
            'short' => 'بولو تريكو زيتوني',
            'tag' => 'توبات · إطلالة 01',
            'title' => $heroFeatureProduct?->name ?: 'بولو تريكو سيج زيتوني',
            'price' => ($heroFeatureProduct ? number_format((float) ($heroFeatureProduct->final_price ?? $heroFeatureProduct->price), 0) : '1,290') . ' ج.م',
            'colorHex' => '#5E6B3A',
            'colorName' => 'زيتوني',
            'modelImage' => asset('assets/fashion/hero-fit-1.webp'),
            'garmentImage' => asset('assets/fashion/hero-garment-1.webp'),
            'url' => $heroFeatureProduct ? route('product.show', $heroFeatureProduct->slug ?: $heroFeatureProduct->id) : route('shop'),
        ],
        [
            'num' => '02',
            'category' => 'tops',
            'short' => 'سويتر ميرينو رملي',
            'tag' => 'توبات · إطلالة 02',
            'title' => $secondProduct?->name ?: 'سويتر ميرينو كرو رملي',
            'price' => ($secondProduct ? number_format((float) ($secondProduct->final_price ?? $secondProduct->price), 0) : '1,450') . ' ج.م',
            'colorHex' => '#D9B98C',
            'colorName' => 'رملي',
            'modelImage' => asset('assets/fashion/hero-fit-2.webp'),
            'garmentImage' => asset('assets/fashion/hero-garment-2.webp'),
            'url' => $secondProduct ? route('product.show', $secondProduct->slug ?: $secondProduct->id) : route('shop'),
        ],
        [
            'num' => '03',
            'category' => 'outerwear',
            'short' => 'أوفرشيرت مبطن زيتوني',
            'tag' => 'جاكيتات · إطلالة 03',
            'title' => $thirdProduct?->name ?: 'أوفرشيرت مبطن أخضر غامق',
            'price' => ($thirdProduct ? number_format((float) ($thirdProduct->final_price ?? $thirdProduct->price), 0) : '2,290') . ' ج.م',
            'colorHex' => '#364B42',
            'colorName' => 'أخضر داكن',
            'modelImage' => asset('assets/fashion/hero-fit-3.webp'),
            'garmentImage' => asset('assets/fashion/hero-garment-3.webp'),
            'url' => $thirdProduct ? route('product.show', $thirdProduct->slug ?: $thirdProduct->id) : route('shop'),
        ],
        [
            'num' => '04',
            'category' => 'outerwear',
            'short' => 'هاي نك إسبريسو',
            'tag' => 'جاكيتات · إطلالة 04',
            'title' => 'سويتر هاي نك إسبريسو',
            'price' => '1,590 ج.م',
            'colorHex' => '#3A3532',
            'colorName' => 'إسبريسو',
            'modelImage' => asset('assets/fashion/hero-fit-4.webp'),
            'garmentImage' => asset('assets/fashion/hero-garment-4.webp'),
            'url' => route('shop'),
        ],
    ];
    $initialModel = $boutiqueModels[0];

    $dressingSteps = [
        [
            'num' => '01',
            'tag' => 'الطبقة الأساسية',
            'title' => 'قميص كتان أتيليه',
            'subtitle' => 'قصّة مريحة من الكتان الطبيعي القابل للتنفس طوال اليوم.',
            'price' => '980 ج.م',
            'image' => asset('assets/fashion/dressing-step-1.png'),
            'url' => route('shop', ['search' => 'قميص']),
        ],
        [
            'num' => '02',
            'tag' => 'تنسيق القوام',
            'title' => 'بنطلون تشينو مفصّل',
            'subtitle' => 'ثبات في القصة مع نسيج قطني ناعم ينساب مع حركتك.',
            'price' => '1,150 ج.م',
            'image' => asset('assets/fashion/dressing-step-2.png'),
            'url' => route('shop', ['search' => 'تشينو']),
        ],
        [
            'num' => '03',
            'tag' => 'الطبقة الخارجية',
            'title' => 'أوفرشيرت وبليزر كتان',
            'subtitle' => 'طبقة خارجية متينة بألوان ترابية دافئة تمنحك حضوراً مميزاً.',
            'price' => '1,890 ج.م',
            'image' => asset('assets/fashion/dressing-step-3.png'),
            'url' => route('shop', ['search' => 'أوفرشيرت']),
        ],
        [
            'num' => '04',
            'tag' => 'الإطلالة المتكاملة',
            'title' => 'تنسيق سَديم الكامل',
            'subtitle' => 'تناغم مثالي للقطع الثلاث مع الحقيبة الجلدية لإطلالة جاهزة.',
            'price' => 'طقم متكامل',
            'image' => asset('assets/fashion/dressing-step-4.png'),
            'url' => route('lookbook.index'),
        ],
    ];
@endphp

<div class="bg-canvas-base min-h-screen overflow-x-clip w-full" dir="rtl">

    {{-- 1. Interactive Virtual Outfit Studio Hero (Auto-Changing Outfits on Same Model) --}}
    <section id="hero-outfit-studio"
             data-outfit-studio
             class="relative w-full outfit-studio-hero bg-[#EFE7DA] border-b border-surface-border overflow-hidden flex flex-col justify-between">
        <h1 class="sr-only">{{ $primaryBanner?->title ?: $siteName }}</h1>

        {{-- Softly Blurred Warm Boutique Interior Background --}}
        <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <img src="{{ asset('assets/fashion/hero-boutique-bg.webp') }}"
                 alt=""
                 aria-hidden="true"
                 class="w-full h-full object-cover scale-105 blur-[3px] brightness-[0.98]">
            <div class="absolute inset-0 bg-gradient-to-b from-[#F6F0E6]/45 via-transparent to-[#EFE7DA]/75"></div>
        </div>

        {{-- Top Center Filter Pill Switcher (الكل / توبات / جاكيتات) --}}
        <div class="relative z-20 w-full px-4 pt-5 sm:pt-7 flex items-center justify-center">
            <div class="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#262220]/10 shadow-md"
                 role="tablist"
                 aria-label="تصفية الإطلالات">
                <button type="button"
                        data-outfit-filter="all"
                        data-active="1"
                        role="tab"
                        aria-selected="true"
                        class="outfit-filter-btn px-5 py-2 min-h-[36px] rounded-full text-xs font-bold cursor-pointer">
                    الكل
                </button>
                <button type="button"
                        data-outfit-filter="tops"
                        data-active="0"
                        role="tab"
                        aria-selected="false"
                        class="outfit-filter-btn px-5 py-2 min-h-[36px] rounded-full text-xs font-bold cursor-pointer">
                    توبات
                </button>
                <button type="button"
                        data-outfit-filter="outerwear"
                        data-active="0"
                        role="tab"
                        aria-selected="false"
                        class="outfit-filter-btn px-5 py-2 min-h-[36px] rounded-full text-xs font-bold cursor-pointer">
                    جاكيتات
                </button>
            </div>
        </div>

        {{-- Center Stage: Male Model with Auto-Crossfading Outfits + Floating Side Garment Cards --}}
        <div class="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-end justify-center min-h-[420px] sm:min-h-[520px]">
            {{-- Right Floating Garment Cards (Desktop RTL Right Side: Items 0 & 1) --}}
            <div data-outfit-parallax="right"
                 class="hidden lg:flex items-center gap-5 absolute end-8 xl:end-14 top-1/2 -translate-y-1/2 z-20">
                @foreach(array_slice($boutiqueModels, 0, 2, true) as $idx => $model)
                    <button type="button"
                            data-outfit-card="{{ $idx }}"
                            data-category="{{ $model['category'] }}"
                            data-title="{{ $model['title'] }}"
                            data-price="{{ $model['price'] }}"
                            data-garment="{{ $model['garmentImage'] }}"
                            data-url="{{ $model['url'] }}"
                            data-active="{{ $idx === 0 ? '1' : '0' }}"
                            aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                            class="outfit-garment-card {{ $idx === 1 ? 'scale-105' : 'scale-95 opacity-90' }} w-[148px] xl:w-[168px] p-3 rounded-2xl bg-white/80 backdrop-blur-md border border-white/90 shadow-xl text-center flex flex-col items-center gap-2 cursor-pointer">
                        <div class="w-full aspect-square rounded-xl bg-[#F7F3ED] overflow-hidden flex items-center justify-center p-2">
                            <img src="{{ $model['garmentImage'] }}"
                                 alt="{{ $model['short'] }}"
                                 loading="eager"
                                 class="w-full h-full object-contain">
                        </div>
                        <span class="text-[11px] font-bold text-[#262220] leading-tight line-clamp-1">{{ $model['short'] }}</span>
                        <span class="text-[11px] font-black text-[#6E655F] tabular-nums">{{ $model['price'] }}</span>
                    </button>
                @endforeach
            </div>

            {{-- Center Standing Model Layer Stack (Crossfading Outfits on Same Man) --}}
            <div class="relative w-[290px] sm:w-[370px] lg:w-[410px] h-[390px] sm:h-[490px] lg:h-[560px] flex items-end justify-center pointer-events-none select-none">
                @foreach($boutiqueModels as $idx => $model)
                    <img data-outfit-model="{{ $idx }}"
                         src="{{ $model['modelImage'] }}"
                         alt="{{ $model['title'] }}"
                         loading="{{ $idx === 0 ? 'eager' : 'lazy' }}"
                         style="opacity: {{ $idx === 0 ? '1' : '0' }};"
                         class="absolute inset-x-0 bottom-0 mx-auto h-full w-auto max-w-none object-contain object-bottom transition-opacity duration-500 ease-out drop-shadow-[0_18px_36px_rgba(38,34,32,0.18)] rounded-t-3xl">
                @endforeach
            </div>

            {{-- Left Floating Garment Cards (Desktop RTL Left Side: Items 2 & 3) --}}
            <div data-outfit-parallax="left"
                 class="hidden lg:flex items-center gap-5 absolute start-8 xl:start-14 top-1/2 -translate-y-1/2 z-20">
                @foreach(array_slice($boutiqueModels, 2, 2, true) as $idx => $model)
                    <button type="button"
                            data-outfit-card="{{ $idx }}"
                            data-category="{{ $model['category'] }}"
                            data-title="{{ $model['title'] }}"
                            data-price="{{ $model['price'] }}"
                            data-garment="{{ $model['garmentImage'] }}"
                            data-url="{{ $model['url'] }}"
                            data-active="{{ $idx === 0 ? '1' : '0' }}"
                            aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                            class="outfit-garment-card {{ $idx === 2 ? 'scale-105' : 'scale-95 opacity-90' }} w-[148px] xl:w-[168px] p-3 rounded-2xl bg-white/80 backdrop-blur-md border border-white/90 shadow-xl text-center flex flex-col items-center gap-2 cursor-pointer">
                        <div class="w-full aspect-square rounded-xl bg-[#F7F3ED] overflow-hidden flex items-center justify-center p-2">
                            <img src="{{ $model['garmentImage'] }}"
                                 alt="{{ $model['short'] }}"
                                 loading="eager"
                                 class="w-full h-full object-contain">
                        </div>
                        <span class="text-[11px] font-bold text-[#262220] leading-tight line-clamp-1">{{ $model['short'] }}</span>
                        <span class="text-[11px] font-black text-[#6E655F] tabular-nums">{{ $model['price'] }}</span>
                    </button>
                @endforeach
            </div>
        </div>

        {{-- Bottom Floating Pill Dock + Mobile Horizontal Garment Strip --}}
        <div class="relative z-20 w-full px-4 sm:px-8 pb-5 sm:pb-7 flex flex-col items-center gap-3">
            {{-- Mobile Garment Selector Strip --}}
            <div class="flex lg:hidden items-center gap-2.5 overflow-x-auto no-scrollbar max-w-full pb-1">
                @foreach($boutiqueModels as $idx => $model)
                    <button type="button"
                            data-outfit-mobile-card="{{ $idx }}"
                            data-category="{{ $model['category'] }}"
                            data-title="{{ $model['title'] }}"
                            data-price="{{ $model['price'] }}"
                            data-garment="{{ $model['garmentImage'] }}"
                            data-url="{{ $model['url'] }}"
                            data-active="{{ $idx === 0 ? '1' : '0' }}"
                            aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                            class="outfit-garment-card shrink-0 w-[92px] p-2 rounded-xl bg-white/85 backdrop-blur-md border border-white/90 shadow-md text-center flex flex-col items-center gap-1 cursor-pointer">
                        <div class="w-full aspect-square rounded-lg bg-[#F7F3ED] overflow-hidden p-1">
                            <img src="{{ $model['garmentImage'] }}"
                                 alt="{{ $model['short'] }}"
                                 class="w-full h-full object-contain">
                        </div>
                        <span class="text-[10px] font-bold text-[#262220] truncate w-full">{{ $model['short'] }}</span>
                    </button>
                @endforeach
            </div>

            {{-- Active Piece Bottom Pill Bar (Thumb + Name + Price + Size Selector + Link) --}}
            <div class="max-w-full flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 sm:gap-5 px-4 py-2.5 rounded-full bg-white/88 backdrop-blur-md border border-[#262220]/10 shadow-xl">
                <div class="flex items-center gap-3 min-w-0">
                    <div class="w-10 h-10 rounded-full bg-[#F7F3ED] border border-surface-border overflow-hidden shrink-0 p-0.5">
                        <img data-outfit-active-thumb
                             src="{{ $initialModel['garmentImage'] }}"
                             alt="{{ $initialModel['title'] }}"
                             class="w-full h-full object-contain rounded-full">
                    </div>
                    <div class="min-w-0 leading-tight text-start">
                        <div data-outfit-active-title class="text-xs font-black text-[#262220] truncate max-w-[140px] sm:max-w-[190px]">
                            {{ $initialModel['title'] }}
                        </div>
                        <div data-outfit-active-price class="text-[11px] font-bold text-[#6E655F] tabular-nums">
                            {{ $initialModel['price'] }}
                        </div>
                    </div>
                </div>

                <div class="hidden sm:block w-px h-7 bg-[#262220]/10"></div>

                <div class="flex items-center gap-1" role="group" aria-label="اختر المقاس">
                    @foreach(['S', 'M', 'L', 'XL'] as $sz)
                        <button type="button"
                                data-outfit-size="{{ $sz }}"
                                data-active="{{ $sz === 'M' ? '1' : '0' }}"
                                aria-pressed="{{ $sz === 'M' ? 'true' : 'false' }}"
                                class="outfit-size-btn w-8 h-8 rounded-full text-[11px] font-bold flex items-center justify-center cursor-pointer">
                            {{ $sz }}
                        </button>
                    @endforeach
                </div>

                <a href="{{ $initialModel['url'] }}"
                   data-outfit-active-link
                   class="px-4 py-2 min-h-[36px] rounded-full bg-[#262220] hover:bg-primary-600 text-white text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors">
                    تسوق الآن
                </a>
            </div>
        </div>
    </section>

    {{-- 2. Full-Width Scroll-Driven 3D Dressing Room --}}
    <section id="dressing-room"
             data-dressing-stage
             class="w-full bg-canvas-base border-b border-surface-border min-h-[82vh] flex items-center py-10 lg:pt-24 lg:pb-14">
        <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

                {{-- Stage Navigator & Progress Controls --}}
                <div class="lg:col-span-4 space-y-6">
                    <div class="space-y-2">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-bold text-primary-600">قصة الإطلالة أثناء التمرير</span>
                            <span data-dressing-counter class="text-xs font-black text-charcoal-heading tabular-nums">01 / 04</span>
                        </div>
                        <h2 class="text-2xl sm:text-4xl font-black text-charcoal-heading leading-tight">
                            غرفة القياس التفاعلية
                        </h2>
                        <p class="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                            انزل بالصفحة أو اختر أي مرحلة لترى تنسيق الملابس يكتمل طبقة بعد طبقة حتى الإطلالة النهائية.
                        </p>
                    </div>

                    {{-- Horizontal Progress Track --}}
                    <div class="w-full h-1.5 rounded-full bg-surface-border overflow-hidden">
                        <div data-dressing-progress
                             class="h-full w-full bg-primary-600 origin-right transition-transform duration-300"
                             style="transform: scaleX(0.25);"></div>
                    </div>

                    {{-- 4 Clickable Layer Steps --}}
                    <div class="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5">
                        @foreach($dressingSteps as $idx => $step)
                            <button type="button"
                                    data-dressing-dot="{{ $idx }}"
                                    data-active="{{ $idx === 0 ? '1' : '0' }}"
                                    aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                                    class="dressing-step-btn w-full min-h-[50px] sm:min-h-[54px] text-start p-2.5 sm:p-3.5 rounded-2xl border border-surface-border bg-canvas-subtle hover:border-primary-400 transition-colors flex items-center justify-between gap-2 sm:gap-3 cursor-pointer">
                                <div class="flex items-center gap-2 sm:gap-3 min-w-0">
                                    <span class="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#262220] text-white text-[11px] sm:text-xs font-black flex items-center justify-center shrink-0 tabular-nums">{{ $step['num'] }}</span>
                                    <div class="min-w-0">
                                        <span class="text-[10px] font-bold text-primary-700 block">{{ $step['tag'] }}</span>
                                        <span class="text-[11px] sm:text-sm font-bold text-charcoal-heading truncate block">{{ $step['title'] }}</span>
                                    </div>
                                </div>
                                <span class="hidden sm:inline text-[11px] font-black text-charcoal-muted shrink-0 tabular-nums">{{ $step['price'] }}</span>
                            </button>
                        @endforeach
                    </div>
                </div>

                {{-- Center Framed 3D Dressing Studio Mirror --}}
                <div class="order-first lg:order-none lg:col-span-4 flex justify-center">
                    <div data-tilt-3d
                         data-tilt-max="5"
                         data-dressing-mirror
                         class="card-3d card-3d-glare touch-pan-y relative w-full max-w-[440px] aspect-[4/5] rounded-3xl border-2 border-[#D9B98C]/70 bg-[#EFE7DA] shadow-2xl p-2">
                        <div class="relative w-full h-full rounded-2xl overflow-hidden bg-[#EFE7DA]">
                            @foreach($dressingSteps as $idx => $step)
                                <div data-dressing-step="{{ $idx }}"
                                     aria-hidden="{{ $idx === 0 ? 'false' : 'true' }}"
                                     class="dressing-layer"
                                     style="opacity: {{ $idx === 0 ? '1' : '0' }}; z-index: {{ $idx === 0 ? '10' : '1' }};">
                                    <img src="{{ $step['image'] }}"
                                         alt="{{ $step['title'] }}"
                                         loading="{{ $idx === 0 ? 'eager' : 'lazy' }}"
                                         class="w-full h-full object-cover object-top">
                                    <div class="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#262220]/90 via-[#262220]/35 to-transparent text-white">
                                        <span class="text-[10px] font-bold text-[#D9B98C]">{{ $step['num'] }} · {{ $step['tag'] }}</span>
                                        <div class="text-sm sm:text-base font-black mt-0.5">{{ $step['title'] }}</div>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    </div>
                </div>

                {{-- Synchronized Garment Details & Look CTA --}}
                <div class="lg:col-span-4 space-y-3 scene-3d">
                    @foreach($dressingSteps as $idx => $step)
                        <a href="{{ $step['url'] }}"
                           data-dressing-card="{{ $idx }}"
                           data-active="{{ $idx === 0 ? '1' : '0' }}"
                           class="dressing-card-item block p-4 rounded-2xl border border-surface-border bg-white/80 hover:border-primary-500 transition-colors transition-transform transition-opacity duration-300">
                            <div class="flex items-start justify-between gap-3">
                                <div class="space-y-1">
                                    <span class="text-[10px] font-bold text-primary-600">{{ $step['tag'] }}</span>
                                    <h3 class="text-sm font-black text-charcoal-heading">{{ $step['title'] }}</h3>
                                    <p class="text-xs text-charcoal-muted leading-relaxed">{{ $step['subtitle'] }}</p>
                                </div>
                                <span class="text-xs font-black text-primary-700 shrink-0 tabular-nums">{{ $step['price'] }}</span>
                            </div>
                        </a>
                    @endforeach

                    <div class="pt-2">
                        <a href="{{ route('lookbook.index') }}"
                           class="w-full py-3.5 px-6 min-h-[46px] rounded-xl bg-[#262220] hover:bg-primary-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-md">
                            <span>تسوق إطلالات اللوك بوك الكاملة</span>
                            <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {{-- 3. Full-Width 3D Opening Wardrobe Showcase (Reveals 4 Main Sections) --}}
    @if($sections->isNotEmpty() || $categories->isNotEmpty())
        <section id="sadeem-wardrobe" class="w-full bg-white border-b border-surface-border py-12 sm:py-16">
            <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-7">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">تفتح تلقائياً أثناء التمرير</span>
                        <h2 class="text-2xl sm:text-4xl font-black text-charcoal-heading mt-0.5">خزانة سَديم للأقسام</h2>
                    </div>

                    <div class="flex flex-wrap items-center gap-3">
                        <button type="button"
                                data-wardrobe-toggle
                                aria-expanded="false"
                                class="px-5 py-2.5 min-h-[44px] rounded-xl bg-canvas-subtle hover:bg-charcoal-heading hover:text-white border border-surface-border text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                            فتح / إغلاق الأبواب
                        </button>
                        <a href="{{ route('categories.index') }}"
                           class="px-5 py-2.5 min-h-[44px] rounded-xl border border-surface-border hover:border-primary-600 text-xs font-bold text-primary-700 inline-flex items-center gap-1.5 transition-colors">
                            <span>عرض كافة التصنيفات</span>
                            <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </a>
                    </div>
                </div>

                {{-- 3D Double Wardrobe Stage --}}
                <div data-wardrobe-stage
                     class="wardrobe-stage relative min-h-[420px] sm:min-h-[540px] lg:min-h-[600px] rounded-3xl overflow-hidden bg-[#EFE7DA] border-2 border-[#D9B98C]/50 shadow-2xl">
                    {{-- Brushed Gold Hanging Rod inside Closet --}}
                    <div class="relative z-10 pt-7 px-6 sm:px-12 pointer-events-none">
                        <div class="h-1.5 w-full rounded-full bg-gradient-to-l from-[#D9B98C] via-[#B5502F]/60 to-[#D9B98C] shadow-sm"></div>
                    </div>

                    {{-- Wardrobe Interior: 4 Hanging Section Frames --}}
                    <div data-wardrobe-interior
                         class="relative z-10 p-5 sm:p-8 lg:p-12 pt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        @if($sections->isNotEmpty())
                            @foreach($sections->take(4) as $section)
                                <a data-wardrobe-rack-item
                                   data-tilt-3d
                                   data-tilt-max="7"
                                   href="{{ route('shop', ['section_id' => $section->id]) }}"
                                   class="card-3d card-3d-glare group relative aspect-[3/4] rounded-2xl bg-[#262220] border border-[#D9B98C]/40 shadow-xl mt-2">
                                    <span class="hidden sm:block absolute -top-7 start-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 w-0.5 h-7 bg-[#D9B98C]" aria-hidden="true"></span>
                                    <div class="absolute inset-0 rounded-2xl overflow-hidden">
                                        @if($section->image_url)
                                            <img src="{{ $section->image_url }}"
                                                 alt="{{ $section->name }}"
                                                 loading="lazy"
                                                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                        @endif
                                        <div class="absolute inset-0 bg-gradient-to-t from-[#262220]/90 via-[#262220]/25 to-transparent"></div>
                                    </div>
                                    <div data-depth-z="24"
                                         class="layer-z-2 relative z-10 h-full flex flex-col justify-end p-4 sm:p-5 text-white space-y-1">
                                        <div class="flex items-center justify-between gap-2">
                                            <h3 class="text-base sm:text-xl font-black text-white">{{ $section->name }}</h3>
                                            <span class="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-600 transition-colors shrink-0">
                                                <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                                </svg>
                                            </span>
                                        </div>
                                        @if($section->description)
                                            <p class="text-[11px] text-[#EFE7DA] line-clamp-1">{{ $section->description }}</p>
                                        @endif
                                    </div>
                                </a>
                            @endforeach
                        @else
                            @foreach($categories->take(4) as $cat)
                                <a data-wardrobe-rack-item
                                   data-tilt-3d
                                   data-tilt-max="7"
                                   href="{{ route('category.product', $cat->id) }}"
                                   class="card-3d card-3d-glare group relative aspect-[3/4] rounded-2xl bg-[#262220] border border-[#D9B98C]/40 shadow-xl mt-2">
                                    <div class="absolute inset-0 rounded-2xl overflow-hidden">
                                        @if($cat->image_url)
                                            <img src="{{ $cat->image_url }}"
                                                 alt="{{ $cat->name }}"
                                                 loading="lazy"
                                                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                        @endif
                                        <div class="absolute inset-0 bg-gradient-to-t from-[#262220]/90 via-[#262220]/25 to-transparent"></div>
                                    </div>
                                    <div data-depth-z="24"
                                         class="layer-z-2 relative z-10 h-full flex flex-col justify-end p-4 sm:p-5 text-white">
                                        <h3 class="text-base sm:text-xl font-black text-white">{{ $cat->name }}</h3>
                                    </div>
                                </a>
                            @endforeach
                        @endif
                    </div>

                    {{-- Interactive 3D Double Fluted Wardrobe Doors --}}
                    <div data-wardrobe-doors-overlay
                         class="wardrobe-scene absolute inset-0 z-20 grid grid-cols-2 cursor-pointer"
                         aria-hidden="true">
                        {{-- Right Wing in RTL (positioned first in grid) --}}
                        <div data-wardrobe-door-right
                             class="wardrobe-door wardrobe-door-right wardrobe-fluted relative h-full border-e border-[#D9B98C]/40 flex items-center justify-end p-4 sm:p-10 shadow-2xl">
                            <div class="flex items-center gap-2.5 sm:gap-4">
                                <div class="text-end">
                                    <span class="text-[8px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] text-[#D9B98C] block">ATELIER</span>
                                    <span class="text-base sm:text-2xl lg:text-3xl font-black text-white">SADEEM</span>
                                </div>
                                <span class="w-2 sm:w-2.5 h-20 sm:h-28 rounded-full bg-gradient-to-b from-[#EFE7DA] via-[#D9B98C] to-[#9E7B4F] shadow-md"></span>
                            </div>
                        </div>

                        {{-- Left Wing in RTL --}}
                        <div data-wardrobe-door-left
                             class="wardrobe-door wardrobe-door-left wardrobe-fluted relative h-full border-s border-[#D9B98C]/40 flex items-center justify-start p-4 sm:p-10 shadow-2xl">
                            <div class="flex items-center gap-2.5 sm:gap-4">
                                <span class="w-2 sm:w-2.5 h-20 sm:h-28 rounded-full bg-gradient-to-b from-[#EFE7DA] via-[#D9B98C] to-[#9E7B4F] shadow-md"></span>
                                <div class="text-start">
                                    <span class="text-[8px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.35em] text-[#D9B98C] block">WARDROBE</span>
                                    <span class="text-base sm:text-2xl lg:text-3xl font-black text-white">سَديم</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    @endif

    {{-- 4. Full-Width New Arrivals 3D Runway Strip --}}
    @if($latestProducts->isNotEmpty())
        <section data-reveal-3d
                 class="w-full bg-canvas-base py-12 sm:py-16 border-b border-surface-border scene-3d"
                 x-data="{
                     scrollTrack(dir) {
                         const el = this.$refs.arrivalsTrack;
                         if (el) el.scrollBy({ left: dir * 340, behavior: 'smooth' });
                     }
                 }">
            <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">إضافات هذا الأسبوع</span>
                        <h2 class="text-2xl sm:text-4xl font-black text-charcoal-heading mt-0.5">وصل حديثاً</h2>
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
                           class="hidden sm:inline-flex items-center px-4 min-h-[44px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors">
                            كل الجديد
                        </a>
                    </div>
                </div>

                <div x-ref="arrivalsTrack"
                     data-fashion-grid
                     data-runway-coverflow
                     class="scene-3d flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory py-4 no-scrollbar">
                    @foreach($latestProducts as $product)
                        <div data-coverflow-item class="w-[74%] sm:w-[44%] md:w-[30%] lg:w-[23.5%] 2xl:w-[19%] shrink-0 snap-start">
                            <x-storefront.ui.product-card :product="$product" />
                        </div>
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    {{-- 5. Full-Bleed Shop-the-Look Editorial Contrast Band --}}
    <section data-reveal-3d
             class="w-full bg-charcoal-heading text-canvas-base border-b border-charcoal-heading overflow-hidden scene-3d">
        <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 py-10 sm:py-14">
            @if(! empty($featuredLookbook) && $featuredLookbook->items->isNotEmpty())
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {{-- Lookbook 3D Visual Frame --}}
                    <div class="lg:col-span-6">
                        <a href="{{ route('lookbook.show', $featuredLookbook->slug) }}"
                           data-tilt-3d
                           data-tilt-max="6"
                           class="card-3d card-3d-glare block relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] max-h-[620px] rounded-3xl border border-white/15 shadow-2xl">
                            <div class="absolute inset-0 rounded-3xl overflow-hidden">
                                @if($featuredLookbook->image_url)
                                    <img src="{{ $featuredLookbook->image_url }}"
                                         alt="{{ $featuredLookbook->title }}"
                                         loading="lazy"
                                         class="w-full h-full object-cover">
                                @endif
                                <div class="absolute inset-0 bg-gradient-to-t from-charcoal-heading/85 via-transparent to-transparent"></div>
                            </div>
                            <div data-depth-z="30"
                                 class="layer-z-2 relative z-10 inline-block m-5 px-3.5 py-1.5 rounded-full bg-white/95 text-charcoal-heading text-[11px] font-black shadow-md">
                                إطلالة متكاملة · {{ $featuredLookbook->items->count() }} قطع
                            </div>
                        </a>
                    </div>

                    {{-- Interactive Outfit Breakdown --}}
                    <div class="lg:col-span-6 space-y-6">
                        <div class="space-y-3">
                            <span class="inline-block px-3.5 py-1 rounded-full bg-primary-600 text-white text-xs font-bold">
                                {{ $featuredLookbook->collection?->season ?: 'إطلالة الموسم' }}
                            </span>
                            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-snug">
                                {{ $featuredLookbook->title }}
                            </h2>
                            @if($featuredLookbook->subtitle)
                                <p class="text-xs sm:text-base text-accent-200 leading-relaxed max-w-xl">
                                    {{ $featuredLookbook->subtitle }}
                                </p>
                            @endif
                        </div>

                        <div class="space-y-3">
                            @foreach($featuredLookbook->items->take(3) as $item)
                                @if($item->product)
                                    <a href="{{ route('product.show', $item->product->slug ?: $item->product->id) }}"
                                       class="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group">
                                        <img src="{{ $item->product->image_url ?? asset('assets/fashion/product-linen-shirt.png') }}"
                                             alt="{{ $item->product->name }}"
                                             loading="lazy"
                                             class="w-14 h-16 rounded-xl object-cover border border-white/15 shrink-0">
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
                               class="px-7 py-3.5 min-h-[46px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors shadow-md">
                                اشترِ اللوك كامل
                            </a>
                            <a href="{{ route('lookbook.index') }}"
                               class="px-6 py-3.5 min-h-[46px] rounded-xl border border-accent-300/40 text-accent-200 hover:bg-white/10 text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                كل الإطلالات
                            </a>
                        </div>
                    </div>
                </div>
            @else
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div class="lg:col-span-6 space-y-5">
                        <span class="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold">
                            كولكشن الموسم وعروض خاصة
                        </span>
                        <h2 class="text-3xl sm:text-4xl font-black text-white leading-snug">
                            قطع مختارة بعناية وتنسيقات جاهزة لكل مناسبة
                        </h2>
                        <p class="text-xs sm:text-base text-accent-200 leading-relaxed max-w-xl">
                            اكتشف تنسيقاتنا الموسمية بأقمشة طبيعية مريحة وألوان متدرجة من درجات الرمال والتيراكوتا والزيتوني لتكمل خزانتك بلمسة مميزة.
                        </p>
                        <div class="flex flex-wrap gap-3 pt-2">
                            <a href="{{ route('shop', ['featured' => 1]) }}"
                               class="px-6 py-3 min-h-[44px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                تصفح المختارات
                            </a>
                            <a href="{{ route('offers.index') }}"
                               class="px-6 py-3 min-h-[44px] rounded-xl border border-accent-300/40 text-accent-200 hover:bg-white/10 text-xs sm:text-sm font-bold inline-flex items-center justify-center transition-colors">
                                العروض والباقات
                            </a>
                        </div>
                    </div>

                    <div class="lg:col-span-6 bg-white/5 p-6 sm:p-8 rounded-3xl">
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
        </div>
    </section>

    {{-- 6. Full-Width Panoramic Seasonal Collections Behind Wind-Blown 3D Linen Curtain --}}
    @if($collectionsList->isNotEmpty())
        <section id="sadeem-curtain"
                 class="w-full bg-white py-12 sm:py-16 border-b border-surface-border">
            <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">تُكشف بتحريك الستارة تلقائياً</span>
                        <h2 class="text-2xl sm:text-4xl font-black text-charcoal-heading mt-0.5">كولكشن الموسم</h2>
                    </div>
                    <div class="flex flex-wrap items-center gap-3">
                        <button type="button"
                                data-curtain-toggle
                                aria-expanded="false"
                                class="px-5 py-2.5 min-h-[44px] rounded-xl bg-canvas-subtle hover:bg-charcoal-heading hover:text-white border border-surface-border text-xs font-bold text-charcoal-heading transition-colors cursor-pointer">
                            فتح / إغلاق الستارة
                        </button>
                        <a href="{{ route('collections.index') }}"
                           class="px-5 py-2.5 min-h-[44px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center">
                            كل الكولكشنز
                        </a>
                    </div>
                </div>

                {{-- 3D Fabric Curtain Reveal Container --}}
                <div data-curtain-stage
                     class="relative rounded-3xl overflow-hidden border border-surface-border bg-canvas-base shadow-xl">
                    <div data-curtain-content
                         data-fashion-grid
                         class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 p-4 sm:p-6">
                        @foreach($collectionsList->take(2) as $collection)
                            <a data-fashion-card
                               data-tilt-3d
                               data-tilt-max="6"
                               href="{{ route('collections.show', $collection->slug) }}"
                               class="card-3d card-3d-glare group relative aspect-[16/9] rounded-3xl bg-charcoal-heading border border-surface-border shadow-md">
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
                                     class="layer-z-2 relative z-10 h-full p-6 sm:p-8 text-white flex items-end justify-between gap-4">
                                    <div class="space-y-1.5">
                                        <span class="inline-block px-3 py-0.5 rounded-full bg-primary-600/90 text-white text-[10px] font-bold">
                                            {{ $collection->season ?: 'إصدار سَديم' }}
                                        </span>
                                        <h3 class="text-xl sm:text-3xl font-black text-white">{{ $collection->name }}</h3>
                                        @if($collection->description)
                                            <p class="text-xs sm:text-sm text-canvas-subtle line-clamp-1 max-w-lg">{{ $collection->description }}</p>
                                        @endif
                                    </div>
                                    <span class="w-11 h-11 rounded-full bg-white text-charcoal-heading flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors shadow-md">
                                        <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                        </svg>
                                    </span>
                                </div>
                            </a>
                        @endforeach
                    </div>

                    {{-- Wind-Blown Linen Curtain Drape Overlay --}}
                    <div data-curtain-overlay
                         class="curtain-scene absolute inset-0 z-20 grid grid-cols-2 cursor-pointer"
                         aria-hidden="true">
                        <div data-curtain-right
                             class="curtain-panel curtain-panel-right relative h-full overflow-hidden border-e border-[#D9B98C]/50 shadow-2xl flex items-center justify-end p-6 sm:p-10">
                            <div class="absolute inset-0 curtain-fabric-linen curtain-wind-wave"></div>
                            <span class="relative z-10 px-4 py-2 rounded-full bg-[#262220]/85 text-[#EFE7DA] text-xs font-black tracking-widest">SADEEM</span>
                        </div>
                        <div data-curtain-left
                             class="curtain-panel curtain-panel-left relative h-full overflow-hidden border-s border-[#D9B98C]/50 shadow-2xl flex items-center justify-start p-6 sm:p-10">
                            <div class="absolute inset-0 curtain-fabric-linen curtain-wind-wave"></div>
                            <span class="relative z-10 px-4 py-2 rounded-full bg-[#262220]/85 text-[#D9B98C] text-xs font-black">مجموعة الموسم</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    @endif

    {{-- 7. Full-Width Featured / Best Sellers Grid --}}
    @if($showcaseProducts->isNotEmpty())
        <section data-reveal-3d class="w-full bg-canvas-base py-12 sm:py-16 border-b border-surface-border scene-3d">
            <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-6">
                <div class="flex items-end justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-primary-600">الأكثر طلباً</span>
                        <h2 class="text-2xl sm:text-4xl font-black text-charcoal-heading mt-0.5">اختيارات العملاء المفضلة</h2>
                    </div>
                    <a href="{{ route('shop') }}"
                       class="px-5 py-2.5 min-h-[44px] rounded-xl border border-surface-border bg-white hover:bg-charcoal-heading hover:text-white text-xs font-bold text-charcoal-heading transition-colors inline-flex items-center">
                        تسوق المزيد
                    </a>
                </div>

                <div data-fashion-grid class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    @foreach($showcaseProducts->take(4) as $product)
                        <x-storefront.ui.product-card :product="$product" />
                    @endforeach
                </div>
            </div>
        </section>
    @endif

    {{-- 8. Full-Width Brands Marquee, Craftsmanship Strip & Showrooms --}}
    <section class="w-full bg-white py-12 sm:py-16 space-y-10">
        <div class="w-full px-4 sm:px-8 lg:px-12 2xl:px-20 space-y-8">
            @if($brands->isNotEmpty())
                <div data-reveal-3d class="bg-canvas-base border border-surface-border rounded-3xl p-6 sm:p-8 space-y-5 overflow-hidden shadow-xs">
                    <div class="flex items-center justify-between gap-4">
                        <div>
                            <span class="text-xs font-bold text-primary-600">شركاء الأناقة</span>
                            <h2 class="text-xl sm:text-2xl font-black text-charcoal-heading">ماركات مختارة</h2>
                        </div>
                        <a href="{{ route('brands.index') }}"
                           class="text-xs font-bold text-primary-700 hover:underline min-h-[44px] inline-flex items-center">
                            استعراض كل الماركات
                        </a>
                    </div>

                    <div class="overflow-hidden">
                        <div data-marquee-track class="flex items-center gap-4 w-max">
                            @foreach($brands as $brand)
                                <a href="{{ route('shop', ['brand_id' => $brand->id]) }}"
                                   class="px-5 py-3 min-h-[54px] rounded-xl border border-surface-border bg-white hover:border-primary-500 transition-colors inline-flex items-center gap-3 shrink-0">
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
                </div>
            @endif

            <div data-reveal-3d class="bg-canvas-base border border-surface-border rounded-3xl overflow-hidden shadow-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-surface-border">
                    <div class="p-6 sm:p-7 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">01</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">خامات طبيعية منتقاة</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">قطن مصري وكتان عالي الجودة لراحة تدوم طوال اليوم.</p>
                    </div>
                    <div class="p-6 sm:p-7 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">02</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">دليل مقاسات دقيق</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">جداول قياس واضحة بالسنتيمتر وتقييمات حقيقية للمقاس.</p>
                    </div>
                    <div class="p-6 sm:p-7 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">03</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">استبدال واسترجاع مرن</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">تبديل المقاس أو اللون بسهولة خلال 14 يوماً من الاستلام.</p>
                    </div>
                    <div class="p-6 sm:p-7 space-y-1.5">
                        <span class="text-xs font-black text-primary-600 tabular-nums">04</span>
                        <h3 class="text-sm font-bold text-charcoal-heading">توصيل سريع وآمن</h3>
                        <p class="text-xs text-charcoal-muted leading-relaxed">شحن لجميع المحافظات مع متابعة فورية لحالة الطلب.</p>
                    </div>
                </div>
            </div>

            @if($branches->isNotEmpty())
                <div data-reveal-3d class="space-y-4">
                    <div class="flex items-center justify-between">
                        <h2 class="text-xl sm:text-2xl font-black text-charcoal-heading">فروعنا ومعارضنا</h2>
                        <a href="{{ route('branches.index') }}"
                           class="text-xs font-bold text-primary-700 hover:underline min-h-[44px] inline-flex items-center">
                            تفاصيل الفروع
                        </a>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                        @foreach($branches->take(3) as $branch)
                            <div class="p-6 rounded-2xl bg-canvas-base border border-surface-border space-y-2 shadow-2xs">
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
                </div>
            @endif
        </div>
    </section>

    {{-- Sticky Quick-Buy Floating Pill (Revealed Only After Scrolling Past Hero Tunnel Dock) --}}
    <div data-sticky-quick-buy
         class="fixed bottom-5 right-3 sm:right-6 z-40 max-w-[calc(100vw-6.5rem)] opacity-0 pointer-events-none translate-y-3 transition-opacity transition-transform duration-300"
         dir="rtl">
        <div class="flex items-center gap-2.5 sm:gap-3.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-[#262220]/95 border border-[#D9B98C]/40 shadow-2xl text-white">
            <span data-sticky-color-dot
                  class="w-4 h-4 rounded-full border border-white/60 shrink-0"
                  style="background-color: {{ $initialModel['colorHex'] }};"></span>
            <div class="min-w-0 leading-tight">
                <div data-sticky-title class="text-[11px] sm:text-xs font-black truncate max-w-[130px] sm:max-w-[200px]">
                    {{ $initialModel['title'] }}
                </div>
                <div class="flex items-center gap-1.5 text-[10px] text-[#D9B98C]">
                    <span data-sticky-color-name>{{ $initialModel['colorName'] }}</span>
                    <span class="hidden sm:inline">·</span>
                    <span data-sticky-price class="hidden sm:inline font-bold tabular-nums">{{ $initialModel['price'] }}</span>
                </div>
            </div>
            <a href="{{ $initialModel['url'] }}"
               data-sticky-buy-link
               class="px-4 py-2 min-h-[40px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-black inline-flex items-center justify-center shrink-0 transition-colors shadow-md">
                اشتري الآن
            </a>
        </div>
    </div>
</div>
