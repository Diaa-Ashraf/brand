<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
        <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">اسم التصنيف <span class="text-primary-600">*</span></label>
        <input type="text" id="name" name="name" value="{{ old('name', $category->name ?? '') }}" required
               placeholder="مثال: قمصان كاجوال، فساتين سهرة..."
               class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
        @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="slug" class="block text-xs font-bold text-charcoal-heading mb-2">الرابط المخصص (Slug)</label>
        <input type="text" id="slug" name="slug" value="{{ old('slug', $category->slug ?? '') }}" dir="ltr"
               placeholder="casual-shirts"
               class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
        @error('slug') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="section_id" class="block text-xs font-bold text-charcoal-heading mb-2">القسم الرئيسي</label>
        <select id="section_id" name="section_id"
                class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
            <option value="">بدون قسم رئيسي</option>
            @foreach($sections as $section)
                <option value="{{ $section->id }}" @selected((int) old('section_id', $category->section_id ?? 0) === $section->id)>
                    {{ $section->name }}
                </option>
            @endforeach
        </select>
        @error('section_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="size_guide_id" class="block text-xs font-bold text-charcoal-heading mb-2">دليل المقاسات</label>
        <select id="size_guide_id" name="size_guide_id"
                class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
            <option value="">بدون دليل مقاسات</option>
            @foreach($sizeGuides as $guide)
                <option value="{{ $guide->id }}" @selected((int) old('size_guide_id', $category->size_guide_id ?? 0) === $guide->id)>
                    {{ $guide->name }}
                </option>
            @endforeach
        </select>
        @error('size_guide_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="parent_id" class="block text-xs font-bold text-charcoal-heading mb-2">التصنيف الأب (اختياري)</label>
        <select id="parent_id" name="parent_id"
                class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
            <option value="">تصنيف رئيسي مستقل</option>
            @foreach($parentCategories as $parentCat)
                <option value="{{ $parentCat->id }}" @selected((int) old('parent_id', $category->parent_id ?? 0) === $parentCat->id)>
                    {{ $parentCat->name }}
                </option>
            @endforeach
        </select>
        @error('parent_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
        <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $category->sort_order ?? 0) }}"
               class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:ring-0 focus:border-primary-600">
        @error('sort_order') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="md:col-span-2">
        <label for="description" class="block text-xs font-bold text-charcoal-heading mb-2">الوصف</label>
        <textarea id="description" name="description" rows="3" placeholder="وصف مختصر للتصنيف ومنتجاته"
                  class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">{{ old('description', $category->description ?? '') }}</textarea>
        @error('description') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="image" class="block text-xs font-bold text-charcoal-heading mb-2">
            صورة التصنيف @if(empty($category)) <span class="text-primary-600">*</span> @endif
        </label>
        <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp" {{ empty($category) ? 'required' : '' }}
               class="w-full px-3 py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal focus:outline-none focus:ring-0 focus:border-primary-600">
        @if(!empty($category?->image_url))
            <img src="{{ $category->image_url }}" alt="{{ $category->name }}" class="mt-3 w-20 h-20 rounded-xl object-cover border border-surface-border">
        @endif
        @error('image') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="flex items-center">
        <label class="inline-flex items-center gap-2.5 cursor-pointer md:pt-4">
            <input type="hidden" name="is_active" value="0">
            <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $category->is_active ?? true))
                   class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
            <span class="text-xs font-bold text-charcoal-heading">التصنيف مفعل ويظهر في المتجر</span>
        </label>
    </div>
</div>
