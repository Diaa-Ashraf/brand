<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
        <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">اسم العلامة التجارية <span class="text-primary-600">*</span></label>
        <input type="text" id="name" name="name" value="{{ old('name', $brand->name ?? '') }}" required
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="slug" class="block text-xs font-bold text-charcoal-heading mb-2">الرابط المخصص (Slug)</label>
        <input type="text" id="slug" name="slug" value="{{ old('slug', $brand->slug ?? '') }}" dir="ltr"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('slug') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="website" class="block text-xs font-bold text-charcoal-heading mb-2">الموقع الإلكتروني</label>
        <input type="url" id="website" name="website" value="{{ old('website', $brand->website ?? '') }}" dir="ltr" placeholder="https://example.com"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('website') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
        <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $brand->sort_order ?? 0) }}"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:border-primary-600">
        @error('sort_order') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="md:col-span-2">
        <label for="description" class="block text-xs font-bold text-charcoal-heading mb-2">نبذة عن البراند</label>
        <textarea id="description" name="description" rows="3"
                  class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">{{ old('description', $brand->description ?? '') }}</textarea>
        @error('description') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="logo" class="block text-xs font-bold text-charcoal-heading mb-2">الشعار (Logo)</label>
        <input type="file" id="logo" name="logo" accept="image/jpeg,image/png,image/webp"
               class="w-full px-3 py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal focus:outline-none focus:ring-0 focus:border-primary-600">
        @if(!empty($brand?->image_url))
            <img src="{{ $brand->image_url }}" alt="{{ $brand->name }}" class="mt-3 w-20 h-20 rounded-xl object-contain bg-canvas-base p-1 border border-surface-border">
        @endif
        @error('logo') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="flex items-center">
        <label class="inline-flex items-center gap-2.5 cursor-pointer pt-4">
            <input type="hidden" name="is_active" value="0">
            <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $brand->is_active ?? true))
                   class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
            <span class="text-xs font-bold text-charcoal-heading">العلامة التجارية مفعلة</span>
        </label>
    </div>
</div>
