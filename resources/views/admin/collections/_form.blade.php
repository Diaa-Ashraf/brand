@php
    $selectedIds = old('product_ids', isset($collection) && $collection ? $collection->products->pluck('id')->all() : []);
    $selectedIds = array_map('intval', is_array($selectedIds) ? $selectedIds : []);
@endphp

<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
        <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">اسم المجموعة <span class="text-primary-600">*</span></label>
        <input type="text" id="name" name="name" value="{{ old('name', $collection->name ?? '') }}" required
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="slug" class="block text-xs font-bold text-charcoal-heading mb-2">الرابط المخصص (Slug)</label>
        <input type="text" id="slug" name="slug" value="{{ old('slug', $collection->slug ?? '') }}" dir="ltr" placeholder="summer-linen-2026"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('slug') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="section_id" class="block text-xs font-bold text-charcoal-heading mb-2">القسم الرئيسي المرتبط</label>
        <select id="section_id" name="section_id"
                class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
            <option value="">عام (لكل الأقسام)</option>
            @foreach($sections as $section)
                <option value="{{ $section->id }}" @selected((int) old('section_id', $collection->section_id ?? 0) === $section->id)>
                    {{ $section->name }}
                </option>
            @endforeach
        </select>
        @error('section_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="season" class="block text-xs font-bold text-charcoal-heading mb-2">الموسم</label>
        <input type="text" id="season" name="season" value="{{ old('season', $collection->season ?? '') }}" placeholder="صيف 2026 / خريف وشتاء 2026"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('season') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="starts_at" class="block text-xs font-bold text-charcoal-heading mb-2">تاريخ البدء</label>
        <input type="date" id="starts_at" name="starts_at"
               value="{{ old('starts_at', isset($collection?->starts_at) ? $collection->starts_at->format('Y-m-d') : '') }}"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('starts_at') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="ends_at" class="block text-xs font-bold text-charcoal-heading mb-2">تاريخ الانتهاء</label>
        <input type="date" id="ends_at" name="ends_at"
               value="{{ old('ends_at', isset($collection?->ends_at) ? $collection->ends_at->format('Y-m-d') : '') }}"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('ends_at') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="md:col-span-2">
        <label for="description" class="block text-xs font-bold text-charcoal-heading mb-2">وصف المجموعة</label>
        <textarea id="description" name="description" rows="3"
                  class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">{{ old('description', $collection->description ?? '') }}</textarea>
        @error('description') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="image" class="block text-xs font-bold text-charcoal-heading mb-2">صورة الغلاف</label>
        <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp"
               class="w-full px-3 py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal focus:outline-none focus:border-primary-600">
        @if(!empty($collection?->image_url))
            <img src="{{ $collection->image_url }}" alt="{{ $collection->name }}" class="mt-3 w-24 h-24 rounded-xl object-cover border border-surface-border">
        @endif
        @error('image') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="space-y-4">
        <div>
            <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
            <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $collection->sort_order ?? 0) }}"
                   class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:border-primary-600">
            @error('sort_order') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <label class="inline-flex items-center gap-2.5 cursor-pointer pt-2">
            <input type="hidden" name="is_active" value="0">
            <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $collection->is_active ?? true))
                   class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
            <span class="text-xs font-bold text-charcoal-heading">المجموعة مفعلة وتظهر في المتجر</span>
        </label>
    </div>

    <div class="md:col-span-2 pt-3 border-t border-surface-border space-y-3" x-data="{ search: '' }">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <label class="block text-xs font-bold text-charcoal-heading">المنتجات داخل المجموعة (<span class="tabular-nums">{{ count($selectedIds) }}</span> مختار)</label>
            <input type="text" x-model="search" placeholder="ابحث باسم المنتج أو الكود..."
                   class="px-3 py-1.5 text-xs bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading w-full sm:w-64">
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto p-3 rounded-xl bg-canvas-base border border-surface-border">
            @foreach($products as $prod)
                <label class="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-surface-border hover:border-primary-400 cursor-pointer text-xs"
                       x-show="search === '' || {{ json_encode(mb_strtolower($prod->name . ' ' . ($prod->sku ?? ''), 'UTF-8')) }}.includes(search.toLowerCase())">
                    <input type="checkbox" name="product_ids[]" value="{{ $prod->id }}" @checked(in_array($prod->id, $selectedIds, true))
                           class="w-4 h-4 rounded border-surface-border text-primary-600 shrink-0">
                    <div class="min-w-0">
                        <span class="font-bold text-charcoal-heading block truncate">{{ $prod->name }}</span>
                        @if($prod->sku)
                            <span class="text-[10px] text-charcoal-muted" dir="ltr">{{ $prod->sku }}</span>
                        @endif
                    </div>
                </label>
            @endforeach
        </div>
        @error('product_ids.*') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>
</div>
