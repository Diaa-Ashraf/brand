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
            'short' => 'كاجوال رجالي',
            'tag' => 'الإطلالة 01 · رجالي',
            'title' => $heroFeatureProduct?->name ?: 'أوفرشيرت كتان أتيليه',
            'pieces' => 'أوفرشيرت زيتوني مفصّل + تيشيرت قطن ناعم + بنطلون تشينو رملي',
            'price' => ($heroFeatureProduct ? number_format((float) ($heroFeatureProduct->final_price ?? $heroFeatureProduct->price), 0) : '1,890') . ' ج.م',
            'colorHex' => '#5E6B3A',
            'colorName' => 'زيتوني',
            'image' => asset('assets/fashion/section-men.png'),
            'url' => $heroFeatureProduct ? route('product.show', $heroFeatureProduct->slug ?: $heroFeatureProduct->id) : route('shop'),
        ],
        [
            'num' => '02',
            'short' => 'لوك المدينة',
            'tag' => 'الإطلالة 02 · لوك بوك',
            'title' => 'إطلالة المدينة العصرية',
            'pieces' => 'قميص كتان أبيض + جاكيت زيتوني خفيف + بنطلون تشينو + حقيبة جلدية',
            'price' => '2,150 ج.م',
            'colorHex' => '#B5502F',
            'colorName' => 'تيراكوتا',
            'image' => asset('assets/fashion/lookbook-city.png'),
            'url' => route('lookbook.index'),
        ],
        [
            'num' => '03',
            'short' => 'طقم الأتيليه',
            'tag' => 'الإطلالة 03 · أتيليه سَديم',
            'title' => $secondProduct?->name ?: 'بدلة الأتيليه الكتانية',
            'pieces' => 'جاكيت كتان تيراكوتا بتفصيل هادئ مع تنسيق طبقات متدرجة',
            'price' => ($secondProduct ? number_format((float) ($secondProduct->final_price ?? $secondProduct->price), 0) : '2,650') . ' ج.م',
            'colorHex' => '#B5502F',
            'colorName' => 'تيراكوتا',
            'image' => asset('assets/fashion/hero-editorial.png'),
            'url' => $secondProduct ? route('product.show', $secondProduct->slug ?: $secondProduct->id) : route('shop'),
        ],
        [
            'num' => '04',
            'short' => 'صيف متوسطي',
            'tag' => 'الإطلالة 04 · كولكشن الصيف',
            'title' => 'إطلالة الصيف المتوسطي',
            'pieces' => 'مجموعة كتان كاملة بألوان الرمال الدافئة والتيراكوتا والزيتوني',
            'price' => '2,400 ج.م',
            'colorHex' => '#D9B98C',
            'colorName' => 'رملي كتان',
            'image' => asset('assets/fashion/collection-summer.png'),
            'url' => route('collections.index'),
        ],
        [
            'num' => '05',
            'short' => 'سيدات كلاسيك',
            'tag' => 'الإطلالة 05 · حريمي',
            'title' => $thirdProduct?->name ?: 'تنسيق سَديم الكلاسيكي',
            'pieces' => 'قصة حريمي أنيقة من الكتان الطبيعي والحرير الناعم بتفاصيل عصرية',
            'price' => ($thirdProduct ? number_format((float) ($thirdProduct->final_price ?? $thirdProduct->price), 0) : '1,950') . ' ج.م',
            'colorHex' => '#D9B98C',
            'colorName' => 'رملي كتان',
            'image' => asset('assets/fashion/section-women.png'),
            'url' => $thirdProduct ? route('product.show', $thirdProduct->slug ?: $thirdProduct->id) : route('shop'),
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

    {{-- 1. Balanced Editorial Gallery Hero with Interactive Foreground Three.js 3D Boutique Showroom --}}
    <section id="hero-boutique-portal"
             data-boutique-portal-stage
             class="relative w-full min-h-[88vh] bg-[#262220] text-white border-b border-[#D9B98C]/20 overflow-hidden flex items-center">
        {{-- Warm Studio Spotlight Ambient Glow --}}
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_45%,rgba(181,80,47,0.18),rgba(217,185,140,0.08)_38%,transparent_72%)] pointer-events-none z-0"></div>

        {{-- Giant Parallax Brand Wordmark Behind Showroom --}}
        <div data-hero-parallax-word
             aria-hidden="true"
             class="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center overflow-hidden">
            <span class="hero-giant-word font-black text-[#EFE7DA]/[0.05] whitespace-nowrap">SADEEM</span>
            <span class="hero-giant-word font-black text-[#D9B98C]/[0.045] whitespace-nowrap -mt-4 sm:-mt-8">سَديم</span>
        </div>

        <div class="relative z-10 w-full px-4 sm:px-8 lg:px-12 2xl:px-20 py-8 sm:py-10 lg:py-12">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

                {{-- Right Column: Balanced Typography, Active Look Card & Quick Navigation --}}
                <div class="lg:col-span-4 space-y-5 order-1">
                    <div data-hero-stagger
                         class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-[#D9B98C]/35 text-xs font-bold text-[#EFE7DA]">
                        <span class="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
                        <span>{{ $siteName }} · صالة العرض التفاعلية 3D</span>
                    </div>

                    <h1 data-hero-stagger
                        class="text-3xl sm:text-4xl xl:text-5xl font-black text-white leading-[1.15] tracking-tight">
                        {{ $primaryBanner?->title ?: 'ادخل صالة عرض سَديم وتفحّص كل إطلالة في فضاء 3D' }}
                    </h1>

                    <p data-hero-stagger
                       class="text-xs sm:text-sm text-[#EFE7DA]/80 leading-relaxed">
                        لفّ صالة العرض بالماوس أو اضغط مباشرة على أي موديل أمامك لتستعرض تفاصيل القطع وتنتقل فوراً للشراء.
                    </p>

                    {{-- Live Synced Active Outfit Spotlight Card --}}
                    <div class="rounded-2xl bg-black/35 border border-[#D9B98C]/30 p-5 space-y-3 shadow-xl">
                        <div class="flex items-center justify-between gap-2">
                            <span data-portal-outfit-tag class="text-[11px] font-bold text-[#D9B98C]">{{ $initialModel['tag'] }}</span>
                            <span data-portal-outfit-price class="text-sm font-black text-[#D9B98C] tabular-nums">{{ $initialModel['price'] }}</span>
                        </div>
                        <h2 data-portal-outfit-title class="text-base sm:text-lg font-black text-white">{{ $initialModel['title'] }}</h2>
                        <p data-portal-outfit-pieces class="text-xs text-[#EFE7DA]/80 leading-relaxed">{{ $initialModel['pieces'] }}</p>

                        <a href="{{ $initialModel['url'] }}"
                           data-portal-outfit-link
                           class="w-full py-3 px-6 min-h-[46px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 transition-colors shadow-lg">
                            <span>تسوق الإطلالة الآن</span>
                            <svg class="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                        </a>

                        {{-- Instant 3D Mannequin Fabric Swatches --}}
                        <div class="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-bold text-[#EFE7DA]/80">لون قماش المانيكان 3D:</span>
                            <div class="flex items-center gap-2">
                                @foreach([
                                    ['hex' => '#5E6B3A', 'name' => 'زيتوني'],
                                    ['hex' => '#B5502F', 'name' => 'تيراكوتا'],
                                    ['hex' => '#D9B98C', 'name' => 'رملي كتان'],
                                    ['hex' => '#262220', 'name' => 'إسبريسو'],
                                    ['hex' => '#EFE7DA', 'name' => 'عاجي طبيعي'],
                                ] as $sIdx => $swatch)
                                    <button type="button"
                                            data-hero-fabric-swatch
                                            data-hex="{{ $swatch['hex'] }}"
                                            data-name="{{ $swatch['name'] }}"
                                            data-active="{{ $sIdx === 0 ? '1' : '0' }}"
                                            aria-pressed="{{ $sIdx === 0 ? 'true' : 'false' }}"
                                            aria-label="تلوين الجاكيت: {{ $swatch['name'] }}"
                                            title="{{ $swatch['name'] }}"
                                            style="background-color: {{ $swatch['hex'] }};"
                                            class="hero-fabric-swatch w-7 h-7 rounded-full border border-white/40 cursor-pointer shrink-0"></button>
                                @endforeach
                            </div>
                        </div>

                        {{-- Instant 3D Fabric Material Texture Switcher --}}
                        <div class="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                            <span class="text-[11px] font-bold text-[#EFE7DA]/80">خامة القماش 3D:</span>
                            <div class="flex flex-wrap items-center gap-1.5">
                                @foreach([
                                    ['id' => 'linen', 'label' => 'كتان محبوك'],
                                    ['id' => 'silk', 'label' => 'حرير ساتان'],
                                    ['id' => 'velvet', 'label' => 'مخمل دافئ'],
                                ] as $fIdx => $fab)
                                    <button type="button"
                                            data-hero-fabric-type="{{ $fab['id'] }}"
                                            data-active="{{ $fIdx === 0 ? '1' : '0' }}"
                                            aria-pressed="{{ $fIdx === 0 ? 'true' : 'false' }}"
                                            class="fabric-type-btn px-2.5 py-1 min-h-[34px] rounded-lg border border-white/20 bg-white/5 hover:border-[#D9B98C] text-[10px] font-bold text-white transition-colors cursor-pointer">
                                        {{ $fab['label'] }}
                                    </button>
                                @endforeach
                            </div>
                        </div>
                    </div>

                    {{-- Compact Experience Jump Links --}}
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <a href="#dressing-room"
                           class="px-3.5 py-2 min-h-[40px] rounded-xl border border-[#D9B98C]/30 bg-white/5 hover:bg-white/15 text-[#EFE7DA] text-[11px] font-bold inline-flex items-center transition-colors">
                            غرفة القياس
                        </a>
                        <a href="#sadeem-wardrobe"
                           class="px-3.5 py-2 min-h-[40px] rounded-xl border border-white/15 bg-black/25 hover:bg-white/10 text-white text-[11px] font-bold inline-flex items-center transition-colors">
                            خزانة سَديم
                        </a>
                        <a href="#sadeem-curtain"
                           class="px-3.5 py-2 min-h-[40px] rounded-xl border border-white/15 bg-black/25 hover:bg-white/10 text-white text-[11px] font-bold inline-flex items-center transition-colors">
                            ستارة الموسم
                        </a>
                    </div>
                </div>

                {{-- Left Column: Foreground Unobstructed Three.js 3D Interactive Showroom --}}
                <div class="lg:col-span-8 space-y-4 order-2">
                    <div class="relative w-full h-[400px] sm:h-[500px] lg:h-[570px] rounded-3xl border border-[#D9B98C]/35 bg-[#1C1816] shadow-2xl overflow-hidden">
                        {{-- Responsive Non-Overlapping Top HUD + 3D Camera Angle Presets --}}
                        <div class="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#262220]/90 border border-[#D9B98C]/40 text-[10px] sm:text-[11px] font-black text-[#D9B98C] tabular-nums">
                                <span data-portal-counter>01 / 05</span>
                                <span>·</span>
                                <span>عرض 3D حي</span>
                            </div>

                            <div class="flex flex-wrap items-center gap-1.5 pointer-events-auto">
                                @foreach([
                                    ['id' => 'gallery', 'label' => 'منظور الصالة'],
                                    ['id' => 'mannequin', 'label' => 'تفاصيل الجاكيت'],
                                    ['id' => 'runway', 'label' => 'ممر الأزياء'],
                                ] as $cIdx => $camBtn)
                                    <button type="button"
                                            data-hero-cam-preset="{{ $camBtn['id'] }}"
                                            data-active="{{ $cIdx === 0 ? '1' : '0' }}"
                                            aria-pressed="{{ $cIdx === 0 ? 'true' : 'false' }}"
                                            class="hero-cam-btn px-2.5 sm:px-3 py-1.5 min-h-[38px] sm:min-h-[40px] rounded-xl bg-[#262220]/90 hover:bg-primary-600 border border-white/20 text-[10px] sm:text-[11px] font-bold text-white transition-colors cursor-pointer">
                                        {{ $camBtn['label'] }}
                                    </button>
                                @endforeach
                            </div>
                        </div>

                        <div class="hidden sm:block absolute bottom-3 start-4 z-20 px-3.5 py-1.5 rounded-full bg-[#262220]/85 border border-white/15 text-[11px] font-bold text-[#EFE7DA]/85 pointer-events-none">
                            اسحب للتدوير 360° · حرّك الماوس لتموّج الحرير الـ 3D
                        </div>

                        {{-- Static Fallback Image (Hidden automatically once WebGL renders cleanly) --}}
                        <div data-showroom-fallback class="absolute inset-0 z-10 flex items-center justify-center bg-[#1C1816]">
                            <img src="{{ $initialModel['image'] }}"
                                 alt="{{ $initialModel['title'] }}"
                                 class="w-full h-full object-cover object-top opacity-90">
                        </div>

                        {{-- Interactive Foreground Three.js Showroom Canvas --}}
                        <div data-boutique-canvas class="showroom-3d-viewport relative z-10 w-full h-full"></div>
                    </div>

                    {{-- Clean Unified Showroom Control Dock (Arrows + 5 Model Avatar Pills) --}}
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-black/30 border border-[#D9B98C]/25">
                        <div class="flex flex-wrap items-center gap-2">
                            @foreach($boutiqueModels as $idx => $model)
                                <button type="button"
                                        data-runway-avatar="{{ $idx }}"
                                        data-tag="{{ $model['tag'] }}"
                                        data-title="{{ $model['title'] }}"
                                        data-pieces="{{ $model['pieces'] }}"
                                        data-price="{{ $model['price'] }}"
                                        data-color-hex="{{ $model['colorHex'] }}"
                                        data-color-name="{{ $model['colorName'] }}"
                                        data-image="{{ $model['image'] }}"
                                        data-url="{{ $model['url'] }}"
                                        data-active="{{ $idx === 0 ? '1' : '0' }}"
                                        aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                                        class="runway-avatar-btn px-3 py-2 min-h-[48px] rounded-xl border border-white/15 bg-white/5 hover:border-[#D9B98C] flex items-center gap-2 cursor-pointer">
                                    <img src="{{ $model['image'] }}"
                                         alt="{{ $model['short'] }}"
                                         class="w-8 h-8 rounded-full object-cover object-top border border-[#D9B98C]/50 shrink-0">
                                    <span class="text-xs font-bold text-white whitespace-nowrap">{{ $model['short'] }}</span>
                                </button>
                            @endforeach
                        </div>

                        <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
                            <button type="button"
                                    data-runway-prev
                                    aria-label="الإطلالة السابقة"
                                    class="w-11 h-11 rounded-xl bg-[#262220] hover:bg-primary-600 border border-[#D9B98C]/40 text-white flex items-center justify-center transition-colors cursor-pointer">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 5l7 7-7 7"/>
                                </svg>
                            </button>
                            <button type="button"
                                    data-runway-next
                                    aria-label="الإطلالة التالية"
                                    class="w-11 h-11 rounded-xl bg-[#262220] hover:bg-primary-600 border border-[#D9B98C]/40 text-white flex items-center justify-center transition-colors cursor-pointer">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 19l-7-7 7-7"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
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
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                        @foreach($dressingSteps as $idx => $step)
                            <button type="button"
                                    data-dressing-dot="{{ $idx }}"
                                    data-active="{{ $idx === 0 ? '1' : '0' }}"
                                    aria-pressed="{{ $idx === 0 ? 'true' : 'false' }}"
                                    class="dressing-step-btn w-full min-h-[54px] text-start p-3.5 rounded-2xl border border-surface-border bg-canvas-subtle hover:border-primary-400 transition-colors flex items-center justify-between gap-3 cursor-pointer">
                                <div class="flex items-center gap-3 min-w-0">
                                    <span class="w-8 h-8 rounded-xl bg-[#262220] text-white text-xs font-black flex items-center justify-center shrink-0 tabular-nums">{{ $step['num'] }}</span>
                                    <div class="min-w-0">
                                        <span class="text-[10px] font-bold text-primary-700 block">{{ $step['tag'] }}</span>
                                        <span class="text-xs sm:text-sm font-bold text-charcoal-heading truncate block">{{ $step['title'] }}</span>
                                    </div>
                                </div>
                                <span class="text-[11px] font-black text-charcoal-muted shrink-0 tabular-nums">{{ $step['price'] }}</span>
                            </button>
                        @endforeach
                    </div>
                </div>

                {{-- Center Framed 3D Dressing Studio Mirror --}}
                <div class="lg:col-span-4 flex justify-center">
                    <div data-tilt-3d
                         data-tilt-max="5"
                         data-dressing-mirror
                         class="card-3d card-3d-glare relative w-full max-w-[440px] aspect-[4/5] rounded-3xl border-2 border-[#D9B98C]/70 bg-[#EFE7DA] shadow-2xl p-2">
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
                     class="wardrobe-stage relative min-h-[540px] lg:min-h-[600px] rounded-3xl overflow-hidden bg-[#EFE7DA] border-2 border-[#D9B98C]/50 shadow-2xl">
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
                         class="wardrobe-scene absolute inset-0 z-20 grid grid-cols-2"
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
                         class="curtain-scene absolute inset-0 z-20 grid grid-cols-2"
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

    {{-- Sticky Quick-Buy Floating Pill (Bottom-Right, Zero Overlap with WhatsApp at Bottom-Left) --}}
    <div class="fixed bottom-5 right-3 sm:right-6 z-40 max-w-[calc(100vw-6.5rem)]" dir="rtl">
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
