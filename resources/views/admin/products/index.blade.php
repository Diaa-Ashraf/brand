@extends('layouts.admin')

@section('title', 'كتالوج المنتجات والمتغيرات')

@section('content')
<div class="max-w-7xl mx-auto space-y-6">

    {{-- Top Header --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <span class="text-xs font-bold text-primary-600 tracking-wider">كتالوج الأزياء والمخزون</span>
            <h1 class="text-2xl sm:text-3xl font-bold text-charcoal-heading mt-1">
                المنتجات والمتغيرات
            </h1>
            <p class="text-xs sm:text-sm text-charcoal-muted mt-1">
                إدارة قطع الملابس والإكسسوارات، الماركات، الألوان والمقاسات، ومخزون كل متغير.
            </p>
        </div>

        <a href="{{ route('admin.products.create') }}"
           class="px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold shadow-sm transition-colors inline-flex items-center justify-center gap-2 shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            <span>إضافة منتج جديد</span>
        </a>
    </div>

    {{-- Filter Card --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-4 sm:p-5 shadow-sm">
        <form method="GET" action="{{ route('admin.products.index') }}" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
            <div class="lg:col-span-3">
                <input type="text" name="search" value="{{ request('search') }}" placeholder="ابحث بالاسم أو SKU..."
                       class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading placeholder-charcoal-light focus:outline-none focus:ring-0 focus:border-primary-600">
            </div>

            <div class="lg:col-span-2">
                <select name="section_id" class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">كل الأقسام</option>
                    @foreach($sections as $section)
                        <option value="{{ $section->id }}" @selected((int) request('section_id') === $section->id)>{{ $section->name }}</option>
                    @endforeach
                </select>
            </div>

            <div class="lg:col-span-2">
                <select name="category_id" class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">كل التصنيفات</option>
                    @foreach($categories as $cat)
                        <option value="{{ $cat->id }}" @selected((int) request('category_id') === $cat->id)>{{ $cat->name }}</option>
                    @endforeach
                </select>
            </div>

            <div class="lg:col-span-2">
                <select name="brand_id" class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">كل الماركات</option>
                    @foreach($brands as $brand)
                        <option value="{{ $brand->id }}" @selected((int) request('brand_id') === $brand->id)>{{ $brand->name }}</option>
                    @endforeach
                </select>
            </div>

            <div class="lg:col-span-2">
                <select name="featured" class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">كل الحالات</option>
                    <option value="1" @selected(request('featured') === '1')>المميزة بالرئيسية فقط</option>
                </select>
            </div>

            <div class="lg:col-span-1 flex gap-2">
                <button type="submit" class="w-full py-2.5 px-3 rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer">
                    تصفية
                </button>
            </div>
        </form>
    </div>

    {{-- Products Table --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-start text-sm">
                <thead class="bg-canvas-base text-charcoal-muted text-[11px] border-b border-surface-border">
                    <tr>
                        <th class="py-3.5 px-5 text-start font-bold">المنتج</th>
                        <th class="py-3.5 px-4 text-start font-bold">التصنيف والماركة</th>
                        <th class="py-3.5 px-4 text-start font-bold">السعر</th>
                        <th class="py-3.5 px-4 text-start font-bold">المتغيرات والمخزون</th>
                        <th class="py-3.5 px-4 text-center font-bold">تمييز</th>
                        <th class="py-3.5 px-5 text-end font-bold">إجراءات</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border/60">
                    @forelse($products as $product)
                        <tr data-animate="stagger" class="hover:bg-canvas-subtle/40 transition-colors">
                            <td class="py-4 px-5">
                                <div class="flex items-center gap-3">
                                    <div class="w-12 h-12 rounded-xl bg-canvas-base border border-surface-border shrink-0 overflow-hidden flex items-center justify-center">
                                        <img src="{{ $product->image_url ?? asset('assets/site/img/horus-product-placeholder.svg') }}"
                                             alt="{{ $product->name }}"
                                             class="w-full h-full object-cover">
                                    </div>
                                    <div class="min-w-0">
                                        <span class="font-bold text-charcoal-heading truncate block max-w-xs text-xs">{{ $product->name }}</span>
                                        <div class="flex items-center gap-2 mt-0.5 text-[11px] text-charcoal-muted">
                                            @if($product->sku)
                                                <span dir="ltr" class="font-mono tabular-nums text-[10px] px-1.5 py-0.5 rounded bg-canvas-subtle border border-surface-border">{{ $product->sku }}</span>
                                            @endif
                                            @if($product->gender_label)
                                                <span>{{ $product->gender_label }}</span>
                                            @endif
                                            @if($product->description)
                                                <span class="truncate max-w-[140px]">{{ Str::limit($product->description, 32) }}</span>
                                            @endif
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td class="py-4 px-4">
                                <div class="flex flex-wrap gap-1.5">
                                    <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-accent-50 border border-accent-200 text-[11px] font-bold text-charcoal-heading whitespace-nowrap">
                                        {{ $product->category?->name ?? 'غير مصنف' }}
                                    </span>
                                    @if($product->brand)
                                        <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-canvas-subtle border border-surface-border text-[11px] font-bold text-charcoal-body whitespace-nowrap">
                                            {{ $product->brand->name }}
                                        </span>
                                    @endif
                                    @if($product->section)
                                        <span class="inline-flex items-center px-2 py-0.5 rounded-lg bg-secondary-50 border border-secondary-200 text-[10px] font-bold text-secondary-700 whitespace-nowrap">
                                            {{ $product->section->name }}
                                        </span>
                                    @endif
                                </div>
                            </td>
                            <td class="py-4 px-4">
                                @if($product->has_discount)
                                    <div class="space-y-0.5">
                                        <div class="flex items-center gap-1.5">
                                            <span class="font-bold text-primary-700 tabular-nums text-xs">{{ format_currency($product->final_price) }}</span>
                                            <span class="px-1.5 py-0.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-[10px] font-bold tabular-nums">-{{ $product->discount_percentage }}%</span>
                                        </div>
                                        <div class="text-[11px] text-charcoal-light line-through tabular-nums">{{ $product->formatted_price }}</div>
                                    </div>
                                @else
                                    <span class="font-bold text-charcoal-heading tabular-nums text-xs">{{ $product->formatted_price }}</span>
                                @endif
                            </td>
                            <td class="py-4 px-4">
                                <div class="space-y-1">
                                    @if($product->available_stock > 5)
                                        <span class="px-2.5 py-0.5 rounded-full bg-secondary-50 border border-secondary-200 text-secondary-700 text-[11px] font-bold inline-block tabular-nums">
                                            {{ $product->available_stock }} قطعة متاحة
                                        </span>
                                    @elseif($product->available_stock > 0)
                                        <span class="px-2.5 py-0.5 rounded-full bg-accent-100 border border-accent-300 text-charcoal-heading text-[11px] font-bold inline-block tabular-nums">
                                            {{ $product->available_stock }} منخفض
                                        </span>
                                    @else
                                        <span class="px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-[11px] font-bold inline-block">
                                            نفدت الكمية
                                        </span>
                                    @endif

                                    <div class="text-[11px] text-charcoal-muted tabular-nums">
                                        {{ $product->variants->count() }} متغير
                                    </div>
                                </div>
                            </td>
                            <td class="py-4 px-4 text-center">
                                <form action="{{ route('admin.products.toggle-featured', $product->id) }}" method="POST">
                                    @csrf
                                    <button type="submit"
                                            class="px-3.5 py-2 min-h-[36px] inline-flex items-center justify-center rounded-full text-[11px] font-bold transition-colors cursor-pointer {{ $product->featured ? 'bg-primary-600 text-white' : 'bg-canvas-subtle text-charcoal-muted border border-surface-border hover:border-primary-400 hover:text-primary-700' }}">
                                        {{ $product->featured ? 'مميز' : 'عادي' }}
                                    </button>
                                </form>
                            </td>
                            <td class="py-4 px-5 text-end">
                                <div class="flex items-center justify-end gap-2">
                                    <a href="{{ route('admin.products.edit', $product->id) }}"
                                       class="px-3.5 py-2 min-h-[36px] inline-flex items-center justify-center rounded-lg border border-surface-border bg-canvas-base hover:bg-canvas-subtle text-charcoal-heading font-bold text-xs transition-colors">
                                        تعديل
                                    </a>

                                    <form action="{{ route('admin.products.destroy', $product->id) }}" method="POST" onsubmit="return confirm('هل أنت متأكد من أرشفة هذا المنتج؟');">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit"
                                                class="px-3.5 py-2 min-h-[36px] inline-flex items-center justify-center rounded-lg border border-primary-200 bg-primary-50 hover:bg-primary-100 text-primary-700 font-bold text-xs transition-colors cursor-pointer">
                                            أرشفة
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="py-12 px-6 text-center text-charcoal-muted font-bold">
                                لا توجد منتجات مطابقة لخيارات البحث الحالية.
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        @if($products->hasPages())
            <div class="p-4 border-t border-surface-border bg-canvas-base">
                {{ $products->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
