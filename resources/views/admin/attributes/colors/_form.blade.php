<div class="grid grid-cols-1 md:grid-cols-2 gap-5" x-data="{ hex: @js(old('hex', $color->hex ?? '#B5502F')) }">
    <div>
        <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">اسم اللون <span class="text-primary-600">*</span></label>
        <input type="text" id="name" name="name" value="{{ old('name', $color->name ?? '') }}" required placeholder="أسود، بيج رملي، زيتوني..."
               class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
        @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="hex" class="block text-xs font-bold text-charcoal-heading mb-2">كود اللون (Hex) <span class="text-primary-600">*</span></label>
        <div class="flex items-center gap-3">
            <input type="color" x-model="hex" class="w-11 h-10 p-1 rounded-xl border border-surface-border bg-white cursor-pointer shrink-0">
            <input type="text" id="hex" name="hex" x-model="hex" required dir="ltr" placeholder="#B5502F"
                   class="flex-1 min-w-0 px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:ring-0 focus:border-primary-600">
        </div>
        @error('hex') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
        <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $color->sort_order ?? 0) }}"
               class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:ring-0 focus:border-primary-600">
        @error('sort_order') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="flex items-center">
        <label class="inline-flex items-center gap-2.5 cursor-pointer pt-4">
            <input type="hidden" name="is_active" value="0">
            <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $color->is_active ?? true))
                   class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
            <span class="text-xs font-bold text-charcoal-heading">اللون مفعل</span>
        </label>
    </div>
</div>
