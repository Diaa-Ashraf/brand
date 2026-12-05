@php
    $isEdit = isset($product) && $product !== null;

    $initialVariants = old('variants');
    if (! is_array($initialVariants)) {
        $initialVariants = $isEdit
            ? $product->variants->map(static fn ($variant): array => [
                '_uid' => 'v-' . $variant->id,
                'id' => $variant->id,
                'color_id' => $variant->color_id ? (string) $variant->color_id : '',
                'size_id' => $variant->size_id ? (string) $variant->size_id : '',
                'sku' => (string) $variant->sku,
                'barcode' => (string) ($variant->barcode ?? ''),
                'price' => $variant->price !== null ? (string) $variant->price : '',
                'stock_quantity' => (int) $variant->stock_quantity,
                'is_active' => (bool) $variant->is_active,
            ])->values()->all()
            : [];
    } else {
        $initialVariants = array_values(array_map(static fn ($row, $idx): array => [
            '_uid' => 'old-' . $idx . '-' . ($row['id'] ?? 'new'),
            'id' => $row['id'] ?? '',
            'color_id' => isset($row['color_id']) ? (string) $row['color_id'] : '',
            'size_id' => isset($row['size_id']) ? (string) $row['size_id'] : '',
            'sku' => (string) ($row['sku'] ?? ''),
            'barcode' => (string) ($row['barcode'] ?? ''),
            'price' => isset($row['price']) ? (string) $row['price'] : '',
            'stock_quantity' => (int) ($row['stock_quantity'] ?? 0),
            'is_active' => filter_var($row['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN),
        ], $initialVariants, array_keys($initialVariants)));
    }

    $keywordsValue = old('keywords');
    if (is_array($keywordsValue)) {
        $keywordsString = implode(', ', $keywordsValue);
    } elseif (is_string($keywordsValue)) {
        $keywordsString = $keywordsValue;
    } elseif ($isEdit) {
        $keywordsString = is_array($product->keywords) ? implode(', ', $product->keywords) : (string) ($product->keywords ?? '');
    } else {
        $keywordsString = '';
    }

    $colorsData = $colors->map(static fn ($c): array => ['id' => $c->id, 'name' => $c->name, 'hex' => $c->hex])->values()->all();
    $sizesData = $sizes->map(static fn ($s): array => ['id' => $s->id, 'name' => $s->name, 'type' => $s->type?->value ?? (string) $s->type])->values()->all();
@endphp

<div class="space-y-6"
     x-data="{
         colors: @js($colorsData),
         sizes: @js($sizesData),
         variants: @js($initialVariants),
         selectedColors: [],
         selectedSizes: [],
         productSkuPrefix: @js(old('sku', $product->sku ?? '')),
         fallbackStock: {{ (int) old('stock_quantity', $product->stock_quantity ?? 10) }},
         init() {
             const usedColors = new Set();
             const usedSizes = new Set();
             this.variants.forEach((v) => {
                 if (v.color_id) usedColors.add(String(v.color_id));
                 if (v.size_id) usedSizes.add(String(v.size_id));
             });
             this.selectedColors = Array.from(usedColors);
             this.selectedSizes = Array.from(usedSizes);
         },
         toggleColor(id) {
             const key = String(id);
             const idx = this.selectedColors.indexOf(key);
             if (idx === -1) this.selectedColors.push(key);
             else this.selectedColors.splice(idx, 1);
         },
         toggleSize(id) {
             const key = String(id);
             const idx = this.selectedSizes.indexOf(key);
             if (idx === -1) this.selectedSizes.push(key);
             else this.selectedSizes.splice(idx, 1);
         },
         generateMatrix() {
             const colorList = this.selectedColors.length ? this.selectedColors : [''];
             const sizeList = this.selectedSizes.length ? this.selectedSizes : [''];

             colorList.forEach((colorId) => {
                 sizeList.forEach((sizeId) => {
                     const exists = this.variants.some((row) => String(row.color_id || '') === String(colorId || '') && String(row.size_id || '') === String(sizeId || ''));
                     if (!exists) {
                         this.variants.push({
                             _uid: 'gen-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
                             id: '',
                             color_id: String(colorId || ''),
                             size_id: String(sizeId || ''),
                             sku: '',
                             barcode: '',
                             price: '',
                             stock_quantity: 5,
                             is_active: true
                         });
                     }
                 });
             });
         },
         addCustomVariant() {
             this.variants.push({
                 _uid: 'row-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
                 id: '',
                 color_id: '',
                 size_id: '',
                 sku: '',
                 barcode: '',
                 price: '',
                 stock_quantity: 0,
                 is_active: true
             });
         },
         removeVariant(index) {
             this.variants.splice(index, 1);
         },
         totalVariantStock() {
             return this.variants.reduce((sum, row) => {
                 return sum + (row.is_active ? Math.max(0, parseInt(row.stock_quantity || 0, 10)) : 0);
             }, 0);
         },
         distinctColorsForImages() {
             const seen = new Set();
             const list = [];
             this.variants.forEach((row) => {
                 if (row.color_id && !seen.has(String(row.color_id))) {
                     seen.add(String(row.color_id));
                     const found = this.colors.find((c) => String(c.id) === String(row.color_id));
                     if (found) list.push(found);
                 }
             });
             this.selectedColors.forEach((colorId) => {
                 if (colorId && !seen.has(String(colorId))) {
                     seen.add(String(colorId));
                     const found = this.colors.find((c) => String(c.id) === String(colorId));
                     if (found) list.push(found);
                 }
             });
             return list;
         }
     }">

    <input type="hidden" name="variants_submitted" value="1">

    {{-- Section 1: Basic Information & Taxonomy --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div class="border-b border-surface-border pb-3">
            <h3 class="text-base font-bold text-charcoal-heading">البيانات الأساسية والتصنيف</h3>
            <p class="text-xs text-charcoal-muted mt-0.5">حدد القسم، التصنيف، الماركة، واسم القطعة ورمزها الأساسي.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label for="section_id" class="block text-xs font-bold text-charcoal-heading mb-1.5">القسم الرئيسي</label>
                <select id="section_id" name="section_id"
                        class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">-- بدون قسم --</option>
                    @foreach($sections as $section)
                        <option value="{{ $section->id }}" @selected((int) old('section_id', $product->section_id ?? 0) === $section->id)>{{ $section->name }}</option>
                    @endforeach
                </select>
                @error('section_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="category_id" class="block text-xs font-bold text-charcoal-heading mb-1.5">التصنيف <span class="text-primary-600">*</span></label>
                <select id="category_id" name="category_id" required
                        class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">-- اختر التصنيف --</option>
                    @foreach($categories as $category)
                        <option value="{{ $category->id }}" @selected((int) old('category_id', $product->category_id ?? 0) === $category->id)>{{ $category->name }}</option>
                    @endforeach
                </select>
                @error('category_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="brand_id" class="block text-xs font-bold text-charcoal-heading mb-1.5">الماركة (Brand)</label>
                <select id="brand_id" name="brand_id"
                        class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">-- بدون ماركة --</option>
                    @foreach($brands as $brand)
                        <option value="{{ $brand->id }}" @selected((int) old('brand_id', $product->brand_id ?? 0) === $brand->id)>{{ $brand->name }}</option>
                    @endforeach
                </select>
                @error('brand_id') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="md:col-span-2">
                <label for="name" class="block text-xs font-bold text-charcoal-heading mb-1.5">اسم المنتج <span class="text-primary-600">*</span></label>
                <input type="text" id="name" name="name" value="{{ old('name', $product->name ?? '') }}" required
                       placeholder="مثال: قميص كتان إيطالي بأكمام طويلة"
                       class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="sku" class="block text-xs font-bold text-charcoal-heading mb-1.5">رمز الموديل (SKU)</label>
                <input type="text" id="sku" name="sku" dir="ltr" x-model="productSkuPrefix"
                       value="{{ old('sku', $product->sku ?? '') }}"
                       placeholder="HRS-SH-104"
                       class="w-full px-4 py-2.5 text-sm font-mono bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('sku') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>
        </div>

        <div>
            <label for="description" class="block text-xs font-bold text-charcoal-heading mb-1.5">وصف المنتج</label>
            <textarea id="description" name="description" rows="3"
                      placeholder="اكتب وصفاً تفصيلياً للقصة، النسيج، وملاءمة القطعة..."
                      class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">{{ old('description', $product->description ?? '') }}</textarea>
            @error('description') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>
    </div>

    {{-- Section 2: Fashion Specifications --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div class="border-b border-surface-border pb-3">
            <h3 class="text-base font-bold text-charcoal-heading">مواصفات الأزياء والخامة</h3>
            <p class="text-xs text-charcoal-muted mt-0.5">تفاصيل تساعد العميل على اختيار المقاس والقصة المناسبة.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
                <label for="gender" class="block text-xs font-bold text-charcoal-heading mb-1.5">الفئة المستهدفة</label>
                <select id="gender" name="gender"
                        class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">-- اختر --</option>
                    @foreach($genders as $val => $label)
                        <option value="{{ $val }}" @selected(old('gender', $product->gender ?? '') === $val)>{{ $label }}</option>
                    @endforeach
                </select>
                @error('gender') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="fit" class="block text-xs font-bold text-charcoal-heading mb-1.5">القصة (Fit)</label>
                <select id="fit" name="fit"
                        class="w-full py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    <option value="">-- اختر --</option>
                    @foreach($fits as $val => $label)
                        <option value="{{ $val }}" @selected(old('fit', $product->fit ?? '') === $val)>{{ $label }}</option>
                    @endforeach
                    @if($isEdit && $product->fit && ! array_key_exists($product->fit, $fits))
                        <option value="{{ $product->fit }}" selected>{{ $product->fit }}</option>
                    @endif
                </select>
                @error('fit') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="season" class="block text-xs font-bold text-charcoal-heading mb-1.5">الموسم / المجموعة</label>
                <input type="text" id="season" name="season" value="{{ old('season', $product->season ?? '') }}"
                       placeholder="صيف 2026 / خريف وشتاء"
                       class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('season') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="material" class="block text-xs font-bold text-charcoal-heading mb-1.5">الخامة (Material)</label>
                <input type="text" id="material" name="material" value="{{ old('material', $product->material ?? '') }}"
                       placeholder="100% قطن مصري مشط"
                       class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('material') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label for="care_instructions" class="block text-xs font-bold text-charcoal-heading mb-1.5">تعليمات الغسيل والعناية</label>
                <textarea id="care_instructions" name="care_instructions" rows="2"
                          placeholder="غسيل بارد على دورة لطيفة، لا تستخدم المبيضات..."
                          class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">{{ old('care_instructions', $product->care_instructions ?? '') }}</textarea>
                @error('care_instructions') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div class="space-y-4">
                <div>
                    <label for="keywords" class="block text-xs font-bold text-charcoal-heading mb-1.5">الكلمات المفتاحية للبحث</label>
                    <input type="text" id="keywords" name="keywords" value="{{ $keywordsString }}"
                           placeholder="قميص، كتان، صيفي، رسمي"
                           class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                    @error('keywords') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
                </div>

                <div>
                    <label for="slug" class="block text-xs font-bold text-charcoal-heading mb-1.5">الرابط الدائم (Slug)</label>
                    <input type="text" id="slug" name="slug" dir="ltr" value="{{ old('slug', $product->slug ?? '') }}"
                           placeholder="اتركه فارغاً للتوليد التلقائي"
                           class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600 text-end">
                    @error('slug') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
                </div>
            </div>
        </div>
    </div>

    {{-- Section 3: Pricing, Cover Image & Status --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div class="border-b border-surface-border pb-3">
            <h3 class="text-base font-bold text-charcoal-heading">التسعير والصورة الرئيسية</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label for="price" class="block text-xs font-bold text-charcoal-heading mb-1.5">السعر الأساسي (ج.م) <span class="text-primary-600">*</span></label>
                <input type="number" step="0.01" min="0" id="price" name="price" required
                       value="{{ old('price', $product->price ?? '0') }}"
                       class="w-full px-4 py-2.5 text-sm font-bold tabular-nums bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('price') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="discount_price" class="block text-xs font-bold text-charcoal-heading mb-1.5">سعر الخصم (اختياري)</label>
                <input type="number" step="0.01" min="0" id="discount_price" name="discount_price"
                       value="{{ old('discount_price', $product->discount_price ?? '') }}"
                       placeholder="أقل من السعر الأساسي"
                       class="w-full px-4 py-2.5 text-sm font-bold tabular-nums bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('discount_price') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div>
                <label for="stock_quantity" class="block text-xs font-bold text-charcoal-heading mb-1.5">
                    إجمالي المخزون
                    <span x-show="variants.length > 0" class="text-[10px] font-bold text-secondary-700">(يحسب تلقائياً من المتغيرات)</span>
                </label>
                <input type="number" min="0" id="stock_quantity" name="stock_quantity" required
                       x-bind:value="variants.length > 0 ? totalVariantStock() : fallbackStock"
                       x-on:input="if (variants.length === 0) fallbackStock = Math.max(0, parseInt($event.target.value || 0, 10))"
                       x-bind:readonly="variants.length > 0"
                       class="w-full px-4 py-2.5 text-sm font-bold tabular-nums bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                @error('stock_quantity') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            <div>
                <label for="image" class="block text-xs font-bold text-charcoal-heading mb-1.5">الصورة الرئيسية للمنتج</label>
                @if($isEdit && $product->image_url)
                    <div class="mb-3 flex items-center gap-3 p-2.5 bg-canvas-base rounded-xl border border-surface-border">
                        <img src="{{ $product->image_url }}" alt="{{ $product->name }}" class="w-14 h-14 rounded-lg object-cover border border-surface-border">
                        <div class="text-xs">
                            <span class="font-bold text-charcoal-heading block">الصورة الحالية</span>
                            <span class="text-[11px] text-charcoal-muted">ارفع صورة جديدة للاستبدال</span>
                        </div>
                    </div>
                @endif
                <input type="file" id="image" name="image" accept="image/*"
                       class="w-full px-3.5 py-2 text-xs bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading file:me-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-charcoal-heading file:text-white hover:file:bg-primary-600 cursor-pointer">
                @error('image') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
            </div>

            <div class="p-4 rounded-xl bg-canvas-base border border-surface-border flex flex-wrap items-center gap-6 md:mt-6">
                <label class="inline-flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" name="featured" value="1" @checked((bool) old('featured', $product->featured ?? false))
                           class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
                    <span class="text-xs font-bold text-charcoal-heading">تمييز في الصفحة الرئيسية</span>
                </label>

                <label class="inline-flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" name="is_active" value="1" @checked((bool) old('is_active', $product->is_active ?? true))
                           class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
                    <span class="text-xs font-bold text-charcoal-heading">نشط ومتاح بالمتجر</span>
                </label>
            </div>
        </div>
    </div>

    {{-- Section 4: Color × Size Variant Matrix Editor --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-surface-border pb-4">
            <div>
                <h3 class="text-base font-bold text-charcoal-heading">محرر المتغيرات (الألوان × المقاسات)</h3>
                <p class="text-xs text-charcoal-muted mt-0.5">اختر الألوان والمقاسات واضغط توليد لإنشاء كل التركيبات، أو أضف متغيراً يدوياً. عند ترك القائمة فارغة يتم إنشاء متغير افتراضي.</p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <button type="button" @click="generateMatrix()"
                        class="px-4 py-2 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs font-bold transition-colors cursor-pointer">
                    توليد التركيبات
                </button>
                <button type="button" @click="addCustomVariant()"
                        class="px-4 py-2 rounded-xl border border-surface-border bg-canvas-base hover:bg-canvas-subtle text-charcoal-heading text-xs font-bold transition-colors cursor-pointer">
                    إضافة صف يدوي
                </button>
            </div>
        </div>

        {{-- Color & Size Pickers --}}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-canvas-base border border-surface-border space-y-2.5">
                <div class="text-xs font-bold text-charcoal-heading">1. اختر الألوان المتاحة</div>
                <div class="flex flex-wrap gap-2">
                    <template x-for="color in colors" :key="color.id">
                        <button type="button"
                                @click="toggleColor(color.id)"
                                class="inline-flex items-center gap-2 px-3 py-2 min-h-[36px] rounded-lg text-xs font-bold border transition-colors cursor-pointer"
                                :class="selectedColors.includes(String(color.id)) ? 'bg-charcoal-heading text-white border-charcoal-heading' : 'bg-white text-charcoal-heading border-surface-border hover:border-primary-400'">
                            <span class="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0" :style="'background-color: ' + color.hex"></span>
                            <span x-text="color.name"></span>
                        </button>
                    </template>
                    @if($colors->isEmpty())
                        <span class="text-xs text-charcoal-muted">لم تتم إضافة ألوان بعد.</span>
                    @endif
                </div>
            </div>

            <div class="p-4 rounded-xl bg-canvas-base border border-surface-border space-y-2.5">
                <div class="text-xs font-bold text-charcoal-heading">2. اختر المقاسات المتاحة</div>
                <div class="flex flex-wrap gap-2">
                    <template x-for="size in sizes" :key="size.id">
                        <button type="button"
                                @click="toggleSize(size.id)"
                                class="px-3 py-2 min-h-[36px] rounded-lg text-xs font-bold border transition-colors cursor-pointer"
                                :class="selectedSizes.includes(String(size.id)) ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-charcoal-heading border-surface-border hover:border-primary-400'">
                            <span x-text="size.name"></span>
                        </button>
                    </template>
                    @if($sizes->isEmpty())
                        <span class="text-xs text-charcoal-muted">لم تتم إضافة مقاسات بعد.</span>
                    @endif
                </div>
            </div>
        </div>

        @if($errors->has('variants') || $errors->has('variants.*'))
            <div class="p-3 rounded-xl bg-primary-50 border border-primary-200 text-xs font-bold text-primary-700 space-y-1">
                @foreach($errors->getMessages() as $field => $msgs)
                    @if(str_starts_with($field, 'variants'))
                        @foreach($msgs as $msg)
                            <div>{{ $msg }}</div>
                        @endforeach
                    @endif
                @endforeach
            </div>
        @endif

        {{-- Variants Table --}}
        <div x-show="variants.length > 0" class="overflow-x-auto border border-surface-border rounded-xl">
            <table class="w-full text-start text-xs">
                <thead class="bg-canvas-base text-charcoal-muted border-b border-surface-border">
                    <tr>
                        <th class="py-3 px-3 text-start font-bold">اللون</th>
                        <th class="py-3 px-3 text-start font-bold">المقاس</th>
                        <th class="py-3 px-3 text-start font-bold">SKU</th>
                        <th class="py-3 px-3 text-start font-bold">سعر خاص</th>
                        <th class="py-3 px-3 text-start font-bold">المخزون</th>
                        <th class="py-3 px-3 text-center font-bold">مفعّل</th>
                        <th class="py-3 px-3 text-end font-bold">حذف</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border/60">
                    <template x-for="(variant, index) in variants" :key="variant._uid">
                        <tr class="hover:bg-canvas-subtle/30">
                            <td class="py-2.5 px-3 min-w-[140px]">
                                <input type="hidden" :name="'variants[' + index + '][id]'" :value="variant.id">
                                <select :name="'variants[' + index + '][color_id]'" x-model="variant.color_id"
                                        x-effect="$el.value = String(variant.color_id || '')"
                                        class="w-full py-2 text-xs bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:border-primary-600">
                                    <option value="">بدون لون</option>
                                    <template x-for="color in colors" :key="color.id">
                                        <option :value="String(color.id)" x-text="color.name" :selected="String(variant.color_id) === String(color.id)"></option>
                                    </template>
                                </select>
                            </td>
                            <td class="py-2.5 px-3 min-w-[130px]">
                                <select :name="'variants[' + index + '][size_id]'" x-model="variant.size_id"
                                        x-effect="$el.value = String(variant.size_id || '')"
                                        class="w-full py-2 text-xs bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:border-primary-600">
                                    <option value="">بدون مقاس</option>
                                    <template x-for="size in sizes" :key="size.id">
                                        <option :value="String(size.id)" x-text="size.name" :selected="String(variant.size_id) === String(size.id)"></option>
                                    </template>
                                </select>
                            </td>
                            <td class="py-2.5 px-3 min-w-[150px]">
                                <input type="text" dir="ltr" :name="'variants[' + index + '][sku]'" x-model="variant.sku"
                                       placeholder="تلقائي"
                                       class="w-full px-3 py-2 text-xs font-mono bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:border-primary-600">
                            </td>
                            <td class="py-2.5 px-3 min-w-[110px]">
                                <input type="number" step="0.01" min="0" :name="'variants[' + index + '][price]'" x-model="variant.price"
                                       placeholder="الافتراضي"
                                       class="w-full px-3 py-2 text-xs tabular-nums bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:border-primary-600">
                            </td>
                            <td class="py-2.5 px-3 min-w-[100px]">
                                <input type="number" min="0" required :name="'variants[' + index + '][stock_quantity]'" x-model.number="variant.stock_quantity"
                                       class="w-full px-3 py-2 text-xs font-bold tabular-nums bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:border-primary-600">
                            </td>
                            <td class="py-2.5 px-3 text-center">
                                <input type="hidden" :name="'variants[' + index + '][is_active]'" :value="variant.is_active ? '1' : '0'">
                                <label class="inline-flex items-center justify-center w-9 h-9 cursor-pointer">
                                    <input type="checkbox" x-model="variant.is_active"
                                           class="w-4 h-4 rounded border-surface-border text-primary-600 cursor-pointer">
                                </label>
                            </td>
                            <td class="py-2.5 px-3 text-end">
                                <button type="button" @click="removeVariant(index)" title="حذف المتغير"
                                        class="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-primary-200 bg-primary-50 hover:bg-primary-100 text-primary-700 transition-colors cursor-pointer">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                </button>
                            </td>
                        </tr>
                    </template>
                </tbody>
            </table>
        </div>
    </div>

    {{-- Section 5: Per-Color Gallery Images --}}
    <div data-animate="fade-up" class="bg-white border border-surface-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div class="border-b border-surface-border pb-3">
            <h3 class="text-base font-bold text-charcoal-heading">معرض الصور وصور كل لون</h3>
            <p class="text-xs text-charcoal-muted mt-0.5">يتم تحسين وضغط الصور بصيغة WebP في الخلفية عبر طابور المهام وربطها باللون المحدد.</p>
        </div>

        @if($isEdit && $product->images->isNotEmpty())
            <div class="space-y-2">
                <div class="text-xs font-bold text-charcoal-heading">الصور المرفوعة حالياً (حدد الصور المراد حذفها):</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    @foreach($product->images as $img)
                        <label class="group relative rounded-xl border border-surface-border bg-canvas-base p-2 flex flex-col gap-2 cursor-pointer hover:border-primary-400">
                            <img src="{{ $img->image_url ?? asset('assets/site/img/horus-product-placeholder.svg') }}"
                                 alt="{{ $img->color?->name ?? 'صورة منتج' }}"
                                 class="w-full h-24 object-cover rounded-lg border border-surface-border">
                            <div class="flex items-center justify-between gap-1 text-[11px]">
                                <span class="truncate font-bold text-charcoal-body">{{ $img->color?->name ?? 'عام' }}</span>
                                <span class="inline-flex items-center gap-1 text-primary-700 font-bold">
                                    <input type="checkbox" name="delete_image_ids[]" value="{{ $img->id }}" class="w-3.5 h-3.5 rounded border-surface-border text-primary-600">
                                    <span>حذف</span>
                                </span>
                            </div>
                        </label>
                    @endforeach
                </div>
            </div>
        @endif

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-canvas-base border border-surface-border space-y-2">
                <label for="color_images_general" class="block text-xs font-bold text-charcoal-heading">صور إضافية عامة للمنتج</label>
                <input type="file" id="color_images_general" name="color_images[general][]" multiple accept="image/*"
                       class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-xl text-charcoal-heading file:me-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-charcoal-heading file:text-white hover:file:bg-primary-600 cursor-pointer">
            </div>

            <template x-for="color in distinctColorsForImages()" :key="'img-' + color.id">
                <div class="p-4 rounded-xl bg-canvas-base border border-surface-border space-y-2">
                    <label :for="'color_images_' + color.id" class="flex items-center gap-2 text-xs font-bold text-charcoal-heading">
                        <span class="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0" :style="'background-color: ' + color.hex"></span>
                        <span>صور اللون: <span x-text="color.name"></span></span>
                    </label>
                    <input type="file" :id="'color_images_' + color.id" :name="'color_images[' + color.id + '][]'" multiple accept="image/*"
                           class="w-full px-3 py-2 text-xs bg-white border border-surface-border rounded-xl text-charcoal-heading file:me-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-primary-600 file:text-white hover:file:bg-primary-700 cursor-pointer">
                </div>
            </template>
        </div>

        @if($errors->has('color_images*'))
            <div class="space-y-1">
                @foreach($errors->getMessages() as $field => $msgs)
                    @if(str_starts_with($field, 'color_images'))
                        @foreach($msgs as $msg)
                            <p class="text-[11px] text-primary-700 font-bold">{{ $msg }}</p>
                        @endforeach
                    @endif
                @endforeach
            </div>
        @endif
    </div>
</div>
