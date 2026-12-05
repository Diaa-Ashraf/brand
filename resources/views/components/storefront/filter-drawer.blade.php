@props([
    'action',
    'filterOptions' => [],
    'fixedCategoryId' => null,
    'activeFiltersCount' => 0,
])

@php
    $sections = $filterOptions['sections'] ?? collect();
    $categories = $filterOptions['categories'] ?? collect();
    $brands = $filterOptions['brands'] ?? collect();
    $colors = $filterOptions['colors'] ?? collect();
    $sizes = $filterOptions['sizes'] ?? collect();
    $genders = $filterOptions['genders'] ?? [];
    $fits = $filterOptions['fits'] ?? [];

    $selectedCategories = array_map('intval', is_array(request('categories')) ? request('categories') : (is_numeric(request('category_id')) ? [(int) request('category_id')] : []));
    $selectedBrands = array_map('intval', is_array(request('brands')) ? request('brands') : (is_numeric(request('brand_id')) ? [(int) request('brand_id')] : []));
    $selectedColors = array_map('intval', is_array(request('colors')) ? request('colors') : (is_numeric(request('color_id')) ? [(int) request('color_id')] : []));
    $selectedSizes = array_map('intval', is_array(request('sizes')) ? request('sizes') : (is_numeric(request('size_id')) ? [(int) request('size_id')] : []));
    $selectedSection = is_numeric(request('section_id')) ? (int) request('section_id') : null;
    $selectedGender = is_scalar(request('gender')) ? (string) request('gender') : '';
    $selectedFit = is_scalar(request('fit')) ? (string) request('fit') : '';
    $safeMinPrice = is_scalar(request('min_price')) ? (string) request('min_price') : '';
    $safeMaxPrice = is_scalar(request('max_price')) ? (string) request('max_price') : '';
    $safeSearch = is_scalar(request('search', request('q'))) ? trim((string) request('search', request('q'))) : '';
    $safeSort = is_scalar(request('sort')) ? (string) request('sort') : 'latest';
@endphp

<div class="hidden lg:block"
     :class="mobileFiltersOpen ? 'fixed inset-0 z-50 flex justify-start' : 'hidden lg:block'"
     @keydown.escape.window="mobileFiltersOpen = false">

    {{-- Mobile Backdrop --}}
    <div x-show="mobileFiltersOpen"
         x-cloak
         x-transition.opacity
         @click="mobileFiltersOpen = false"
         class="fixed inset-0 bg-charcoal-heading/55 backdrop-blur-sm lg:hidden"></div>

    {{-- Single Responsive Filter Panel (Desktop Sticky Sidebar + Mobile Drawer) --}}
    <aside class="relative w-full max-w-xs sm:max-w-sm lg:max-w-none bg-white border-e lg:border border-surface-border lg:rounded-2xl shadow-xl lg:shadow-sm flex flex-col max-h-dvh lg:max-h-none overflow-hidden z-10 lg:sticky lg:top-24">
        <div class="flex items-center justify-between px-5 py-4 border-b border-surface-border bg-canvas-base lg:rounded-t-2xl">
            <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                </svg>
                <h2 class="text-sm font-bold text-charcoal-heading">تصفية النتائج</h2>
                @if($activeFiltersCount > 0)
                    <span class="px-2 py-0.5 rounded-full bg-primary-600 text-white text-[10px] font-bold tabular-nums">{{ $activeFiltersCount }}</span>
                @endif
            </div>

            <div class="flex items-center gap-2">
                @if($activeFiltersCount > 0)
                    <a href="{{ $action }}" class="text-xs font-bold text-primary-700 hover:underline min-h-[36px] inline-flex items-center px-1">مسح الكل</a>
                @endif
                <button type="button"
                        @click="mobileFiltersOpen = false"
                        class="lg:hidden w-9 h-9 rounded-xl border border-surface-border bg-white text-charcoal-heading flex items-center justify-center cursor-pointer"
                        aria-label="إغلاق الفلاتر">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        </div>

        <form action="{{ $action }}" method="GET" class="flex-1 overflow-y-auto p-5 space-y-6 text-xs">
            @if($safeSearch !== '')
                <input type="hidden" name="search" value="{{ $safeSearch }}">
            @endif
            @if($safeSort !== 'latest')
                <input type="hidden" name="sort" value="{{ $safeSort }}">
            @endif

            {{-- Sections --}}
            @if($fixedCategoryId === null && $sections->isNotEmpty())
                <div class="space-y-1.5">
                    <h3 class="text-xs font-bold text-charcoal-heading mb-1">القسم</h3>
                    <div>
                        <label class="flex items-center justify-between min-h-[36px] py-1.5 cursor-pointer text-charcoal hover:text-primary-700">
                            <span class="flex items-center gap-2">
                                <input type="radio" name="section_id" value="" @checked($selectedSection === null) class="w-4 h-4">
                                <span>جميع الأقسام</span>
                            </span>
                        </label>
                        @foreach($sections as $section)
                            <label class="flex items-center justify-between min-h-[36px] py-1.5 cursor-pointer text-charcoal hover:text-primary-700">
                                <span class="flex items-center gap-2">
                                    <input type="radio" name="section_id" value="{{ $section->id }}" @checked($selectedSection === $section->id) class="w-4 h-4">
                                    <span>{{ $section->name }}</span>
                                </span>
                                <span class="text-[11px] text-charcoal-light tabular-nums">({{ $section->products_count }})</span>
                            </label>
                        @endforeach
                    </div>
                </div>
            @endif

            {{-- Categories --}}
            @if($fixedCategoryId === null && $categories->isNotEmpty())
                <div class="pt-4 border-t border-surface-border space-y-2">
                    <h3 class="text-xs font-bold text-charcoal-heading">التصنيفات</h3>
                    <div class="space-y-0.5 max-h-48 overflow-y-auto pe-1">
                        @foreach($categories as $category)
                            <label class="flex items-center justify-between min-h-[36px] py-1.5 cursor-pointer text-charcoal hover:text-primary-700">
                                <span class="flex items-center gap-2">
                                    <input type="checkbox" name="categories[]" value="{{ $category->id }}" @checked(in_array($category->id, $selectedCategories, true)) class="w-4 h-4 rounded">
                                    <span>{{ $category->name }}</span>
                                </span>
                                <span class="text-[11px] text-charcoal-light tabular-nums">({{ $category->products_count }})</span>
                            </label>
                        @endforeach
                    </div>
                </div>
            @endif

            {{-- Colors --}}
            @if($colors->isNotEmpty())
                <div class="pt-4 border-t border-surface-border space-y-2.5">
                    <h3 class="text-xs font-bold text-charcoal-heading">اللون</h3>
                    <div class="flex flex-wrap gap-2">
                        @foreach($colors as $color)
                            @php $isColorChecked = in_array($color->id, $selectedColors, true); @endphp
                            <label class="cursor-pointer min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-colors {{ $isColorChecked ? 'border-primary-600 bg-primary-50 text-primary-800' : 'border-surface-border bg-canvas-base text-charcoal hover:border-charcoal-muted' }}">
                                <input type="checkbox" name="colors[]" value="{{ $color->id }}" @checked($isColorChecked) class="sr-only">
                                <span class="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0" style="background-color: {{ $color->hex }}"></span>
                                <span>{{ $color->name }}</span>
                            </label>
                        @endforeach
                    </div>
                </div>
            @endif

            {{-- Sizes --}}
            @if($sizes->isNotEmpty())
                <div class="pt-4 border-t border-surface-border space-y-2.5">
                    <h3 class="text-xs font-bold text-charcoal-heading">المقاس</h3>
                    <div class="flex flex-wrap gap-1.5">
                        @foreach($sizes as $size)
                            @php $isSizeChecked = in_array($size->id, $selectedSizes, true); @endphp
                            <label class="cursor-pointer min-w-[38px] min-h-[36px] px-2.5 py-1.5 inline-flex items-center justify-center rounded-lg border text-[11px] font-bold transition-colors {{ $isSizeChecked ? 'border-primary-600 bg-primary-600 text-white' : 'border-surface-border bg-canvas-base text-charcoal-heading hover:border-primary-400' }}">
                                <input type="checkbox" name="sizes[]" value="{{ $size->id }}" @checked($isSizeChecked) class="sr-only">
                                <span>{{ $size->name }}</span>
                            </label>
                        @endforeach
                    </div>
                </div>
            @endif

            {{-- Brands --}}
            @if($brands->isNotEmpty())
                <div class="pt-4 border-t border-surface-border space-y-2">
                    <h3 class="text-xs font-bold text-charcoal-heading">الماركة</h3>
                    <div class="space-y-0.5 max-h-40 overflow-y-auto pe-1">
                        @foreach($brands as $brand)
                            <label class="flex items-center justify-between min-h-[36px] py-1.5 cursor-pointer text-charcoal hover:text-primary-700">
                                <span class="flex items-center gap-2">
                                    <input type="checkbox" name="brands[]" value="{{ $brand->id }}" @checked(in_array($brand->id, $selectedBrands, true)) class="w-4 h-4 rounded">
                                    <span>{{ $brand->name }}</span>
                                </span>
                                <span class="text-[11px] text-charcoal-light tabular-nums">({{ $brand->products_count }})</span>
                            </label>
                        @endforeach
                    </div>
                </div>
            @endif

            {{-- Gender & Fit --}}
            @if($genders !== [] || $fits !== [])
                <div class="pt-4 border-t border-surface-border space-y-3">
                    @if($genders !== [])
                        <div>
                            <label for="filter_gender" class="block text-xs font-bold text-charcoal-heading mb-1.5">الفئة</label>
                            <select id="filter_gender" name="gender" class="w-full min-h-[38px] py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                                <option value="">الكل</option>
                                @foreach($genders as $val => $label)
                                    <option value="{{ $val }}" @selected($selectedGender === $val)>{{ $label }}</option>
                                @endforeach
                            </select>
                        </div>
                    @endif

                    @if($fits !== [])
                        <div>
                            <label for="filter_fit" class="block text-xs font-bold text-charcoal-heading mb-1.5">القصة (Fit)</label>
                            <select id="filter_fit" name="fit" class="w-full min-h-[38px] py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading">
                                <option value="">الكل</option>
                                @foreach($fits as $val => $label)
                                    <option value="{{ $val }}" @selected($selectedFit === $val)>{{ $label }}</option>
                                @endforeach
                            </select>
                        </div>
                    @endif
                </div>
            @endif

            {{-- Price Range --}}
            <div class="pt-4 border-t border-surface-border space-y-2.5">
                <h3 class="text-xs font-bold text-charcoal-heading">نطاق السعر (ج.م)</h3>
                <div class="grid grid-cols-2 gap-2">
                    <input type="number" name="min_price" min="0" value="{{ $safeMinPrice }}" placeholder="من"
                           class="w-full min-h-[38px] px-3 py-2 text-xs tabular-nums bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
                    <input type="number" name="max_price" min="0" value="{{ $safeMaxPrice }}" placeholder="إلى"
                           class="w-full min-h-[38px] px-3 py-2 text-xs tabular-nums bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
                </div>
            </div>

            {{-- Availability & Deals --}}
            <div class="pt-4 border-t border-surface-border space-y-1">
                <label class="flex items-center gap-2.5 min-h-[36px] py-1.5 cursor-pointer text-charcoal">
                    <input type="checkbox" name="in_stock" value="1" @checked(request()->boolean('in_stock')) class="w-4 h-4 rounded">
                    <span class="font-bold">المتوفر بالمخزون فقط</span>
                </label>

                <label class="flex items-center gap-2.5 min-h-[36px] py-1.5 cursor-pointer text-charcoal">
                    <input type="checkbox" name="deals_only" value="1" @checked(request()->boolean('deals_only')) class="w-4 h-4 rounded">
                    <span class="font-bold text-primary-700">العروض والخصومات فقط</span>
                </label>
            </div>

            {{-- Submit CTA --}}
            <div class="pt-4 border-t border-surface-border flex gap-2">
                <button type="submit"
                        class="flex-1 py-2.5 px-4 min-h-[40px] rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors cursor-pointer">
                    تطبيق الفلاتر
                </button>
                @if($activeFiltersCount > 0)
                    <a href="{{ $action }}"
                       class="px-3.5 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-xl border border-surface-border bg-canvas-base hover:bg-canvas-subtle text-charcoal-heading text-xs font-bold transition-colors">
                        إعادة ضبط
                    </a>
                @endif
            </div>
        </form>
    </aside>
</div>
