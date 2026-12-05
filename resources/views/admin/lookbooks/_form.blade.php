@php
    $initialItems = old('items');
    if (! is_array($initialItems)) {
        $initialItems = isset($lookbook) && $lookbook
            ? $lookbook->items->map(static fn ($item) => [
                'product_id' => $item->product_id,
                'x_percent' => $item->x_percent,
                'y_percent' => $item->y_percent,
                'note' => $item->note ?? '',
            ])->values()->all()
            : [];
    }
    $initialPreview = $lookbook?->image_url ?? '';
@endphp

<div class="space-y-6"
     x-data="{
        items: @js(array_values($initialItems)),
        activeIdx: 0,
        previewUrl: @js($initialPreview),
        addItem() {
            this.items.push({ product_id: '', x_percent: 50, y_percent: 50, note: '' });
            this.activeIdx = this.items.length - 1;
        },
        removeItem(idx) {
            this.items.splice(idx, 1);
            if (this.activeIdx >= this.items.length) {
                this.activeIdx = Math.max(0, this.items.length - 1);
            }
        },
        placePin(event) {
            if (this.items.length === 0) {
                this.addItem();
            }
            const rect = event.currentTarget.getBoundingClientRect();
            const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
            const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
            this.items[this.activeIdx].x_percent = Number(x.toFixed(2));
            this.items[this.activeIdx].y_percent = Number(y.toFixed(2));
        },
        handleFile(event) {
            const file = event.target.files[0];
            if (file) {
                this.previewUrl = URL.createObjectURL(file);
            }
        }
     }">

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
            <label for="title" class="block text-xs font-bold text-charcoal-heading mb-2">عنوان الإطلالة <span class="text-primary-600">*</span></label>
            <input type="text" id="title" name="title" value="{{ old('title', $lookbook->title ?? '') }}" required
                   class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
            @error('title') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div>
            <label for="slug" class="block text-xs font-bold text-charcoal-heading mb-2">الرابط المخصص (Slug)</label>
            <input type="text" id="slug" name="slug" value="{{ old('slug', $lookbook->slug ?? '') }}" dir="ltr" placeholder="weekend-linen-look"
                   class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
            @error('slug') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div>
            <label for="collection_id" class="block text-xs font-bold text-charcoal-heading mb-2">المجموعة الموسمية</label>
            <select id="collection_id" name="collection_id"
                    class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
                <option value="">بدون مجموعة محددة</option>
                @foreach($collections as $col)
                    <option value="{{ $col->id }}" @selected((int) old('collection_id', $lookbook->collection_id ?? 0) === $col->id)>
                        {{ $col->name }} {{ $col->season ? "({$col->season})" : '' }}
                    </option>
                @endforeach
            </select>
            @error('collection_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div>
            <label for="subtitle" class="block text-xs font-bold text-charcoal-heading mb-2">عنوان فرعي مختصر</label>
            <input type="text" id="subtitle" name="subtitle" value="{{ old('subtitle', $lookbook->subtitle ?? '') }}" placeholder="إطلالة صباحية مريحة من الكتان المصري"
                   class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">
            @error('subtitle') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div class="md:col-span-2">
            <label for="description" class="block text-xs font-bold text-charcoal-heading mb-2">وصف الإطلالة</label>
            <textarea id="description" name="description" rows="2"
                      class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:border-primary-600">{{ old('description', $lookbook->description ?? '') }}</textarea>
            @error('description') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div>
            <label for="image" class="block text-xs font-bold text-charcoal-heading mb-2">صورة الإطلالة</label>
            <input type="file" id="image" name="image" accept="image/jpeg,image/png,image/webp" @change="handleFile($event)"
                   class="w-full px-3 py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal focus:outline-none focus:border-primary-600">
            @error('image') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div class="space-y-4">
            <div>
                <label for="sort_order" class="block text-xs font-bold text-charcoal-heading mb-2">ترتيب العرض</label>
                <input type="number" id="sort_order" name="sort_order" min="0" value="{{ old('sort_order', $lookbook->sort_order ?? 0) }}"
                       class="w-full px-4 py-2.5 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading tabular-nums focus:outline-none focus:border-primary-600">
            </div>

            <label class="inline-flex items-center gap-2.5 cursor-pointer">
                <input type="hidden" name="is_active" value="0">
                <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $lookbook->is_active ?? true))
                       class="w-4 h-4 rounded border-surface-border text-primary-600">
                <span class="text-xs font-bold text-charcoal-heading">الإطلالة مفعلة وتظهر في المتجر</span>
            </label>
        </div>
    </div>

    {{-- Interactive Hotspot Picker --}}
    <div class="pt-5 border-t border-surface-border grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-bold text-charcoal-heading">اضغط على الصورة لتحديد مكان القطعة النشطة</span>
                <span class="text-[11px] font-bold text-primary-700 tabular-nums" x-show="items.length > 0" x-text="'النقطة #' + (activeIdx + 1)"></span>
            </div>

            <div class="relative aspect-[3/4] rounded-2xl bg-canvas-base border-2 border-dashed border-surface-border overflow-hidden cursor-crosshair select-none"
                 @click="placePin($event)">
                <template x-if="previewUrl">
                    <img :src="previewUrl" alt="معاينة الإطلالة" class="w-full h-full object-cover pointer-events-none">
                </template>
                <template x-if="!previewUrl">
                    <div class="w-full h-full flex items-center justify-center p-6 text-center text-xs text-charcoal-muted">
                        ارفع صورة الإطلالة أولاً ثم اضغط في أي موضع لتثبيت النقاط
                    </div>
                </template>

                <template x-for="(item, idx) in items" :key="idx">
                    <button type="button"
                            @click.stop="activeIdx = idx"
                            :style="`left: ${item.x_percent}%; top: ${item.y_percent}%;`"
                            :class="activeIdx === idx ? 'bg-primary-600 scale-110 ring-4 ring-white/80' : 'bg-charcoal-heading hover:bg-primary-600'"
                            class="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-md cursor-pointer transition-transform tabular-nums"
                            x-text="idx + 1"></button>
                </template>
            </div>
        </div>

        <div class="lg:col-span-7 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="text-sm font-bold text-charcoal-heading">القطع داخل الإطلالة</h3>
                <button type="button" @click="addItem()"
                        class="px-3.5 py-2 min-h-[36px] inline-flex items-center rounded-xl bg-charcoal-heading hover:bg-primary-600 text-white text-xs font-bold transition-colors cursor-pointer">
                    + إضافة قطعة
                </button>
            </div>

            <template x-if="items.length === 0">
                <div class="p-6 rounded-xl bg-canvas-base border border-surface-border text-xs text-charcoal-muted text-center">
                    لا توجد قطع مضافة بعد. اضغط «إضافة قطعة» أو انقر مباشرة على الصورة.
                </div>
            </template>

            <div class="space-y-3">
                <template x-for="(item, idx) in items" :key="idx">
                    <div @click="activeIdx = idx"
                         :class="activeIdx === idx ? 'border-primary-600 bg-primary-50/30' : 'border-surface-border bg-canvas-base'"
                         class="p-4 rounded-xl border space-y-3 transition-colors">
                        <div class="flex items-center justify-between gap-2">
                            <span class="inline-flex items-center gap-2 text-xs font-bold text-charcoal-heading">
                                <span class="w-6 h-6 rounded-full bg-primary-600 text-white inline-flex items-center justify-center text-[11px] tabular-nums" x-text="idx + 1"></span>
                                نقطة منتج
                            </span>
                            <button type="button" @click.stop="removeItem(idx)"
                                    class="px-2.5 py-2 min-h-[36px] inline-flex items-center text-xs font-bold text-primary-700 hover:underline cursor-pointer">
                                إزالة
                            </button>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div class="sm:col-span-6">
                                <label class="block text-[11px] font-bold text-charcoal-muted mb-1">المنتج <span class="text-primary-600">*</span></label>
                                <select :name="`items[${idx}][product_id]`" x-model="item.product_id" required
                                        class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-lg text-charcoal-heading">
                                    <option value="">اختر منتجاً...</option>
                                    @foreach($products as $prod)
                                        <option value="{{ $prod->id }}">{{ $prod->name }} {{ $prod->sku ? "({$prod->sku})" : '' }}</option>
                                    @endforeach
                                </select>
                            </div>

                            <div class="sm:col-span-3">
                                <label class="block text-[11px] font-bold text-charcoal-muted mb-1">X %</label>
                                <input type="number" step="0.01" min="0" max="100" :name="`items[${idx}][x_percent]`" x-model="item.x_percent" required
                                       class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-lg tabular-nums">
                            </div>

                            <div class="sm:col-span-3">
                                <label class="block text-[11px] font-bold text-charcoal-muted mb-1">Y %</label>
                                <input type="number" step="0.01" min="0" max="100" :name="`items[${idx}][y_percent]`" x-model="item.y_percent" required
                                       class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-lg tabular-nums">
                            </div>

                            <div class="sm:col-span-12">
                                <label class="block text-[11px] font-bold text-charcoal-muted mb-1">ملاحظة التنسيق (اختياري)</label>
                                <input type="text" :name="`items[${idx}][note]`" x-model="item.note" placeholder="مثال: الجاكيت الخارجي بمقاس مريح"
                                       class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-lg">
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</div>
