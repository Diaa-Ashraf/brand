<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div>
        <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">المقاس <span class="text-primary-600">*</span></label>
        <input type="text" id="name" name="name" value="{{ old('name', $size->name ?? '') }}" required placeholder="S, M, L, XL, 42..."
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
        @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="type" class="block text-xs font-bold text-charcoal-heading mb-2">نوع المقاس <span class="text-primary-600">*</span></label>
        <select id="type" name="type" required class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
            @foreach($sizeTypes as $sizeType)
                <option value="{{ $sizeType->value }}" @selected(old('type', $size?->type?->value ?? 'clothing') === $sizeType->value)>
                    {{ $sizeType->label() }}
                </option>
            @endforeach
        </select>
        @error('type') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div>
        <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
        <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $size->sort_order ?? 0) }}"
               class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:border-primary-600">
        @error('sort_order') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>

    <div class="flex items-center">
        <label class="inline-flex items-center gap-2.5 cursor-pointer pt-4">
            <input type="hidden" name="is_active" value="0">
            <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $size->is_active ?? true))
                   class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
            <span class="text-xs font-bold text-charcoal-heading">المقاس مفعل</span>
        </label>
    </div>
</div>
