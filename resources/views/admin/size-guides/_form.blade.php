@php
    $defaultHeaders = ['المقاس', 'الصدر (سم)', 'الخصر (سم)', 'الطول (سم)'];
    $defaultRows = [
        ['S', '92 - 96', '76 - 80', '68'],
        ['M', '98 - 102', '82 - 86', '70'],
        ['L', '104 - 108', '88 - 92', '72'],
        ['XL', '110 - 116', '94 - 100', '74'],
    ];

    $initialHeaders = old('headers', $sizeGuide->table['headers'] ?? $defaultHeaders);
    $initialRows = old('rows', $sizeGuide->table['rows'] ?? $defaultRows);
@endphp

<div class="space-y-6"
     x-data="{
         headers: @js(array_values($initialHeaders)),
         rows: @js(array_values($initialRows)),
         addColumn() {
             this.headers.push('قياس إضافي');
             this.rows.forEach((row) => row.push(''));
         },
         removeColumn(colIndex) {
             if (this.headers.length <= 2) return;
             this.headers.splice(colIndex, 1);
             this.rows.forEach((row) => row.splice(colIndex, 1));
         },
         addRow() {
             this.rows.push(this.headers.map(() => ''));
         },
         removeRow(rowIndex) {
             if (this.rows.length <= 1) return;
             this.rows.splice(rowIndex, 1);
         }
     }">

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
            <label for="name" class="block text-xs font-bold text-charcoal-heading mb-2">اسم دليل المقاسات <span class="text-primary-600">*</span></label>
            <input type="text" id="name" name="name" value="{{ old('name', $sizeGuide->name ?? '') }}" required
                   placeholder="مثال: مقاسات التيشيرتات والقمصان الرجالي"
                   class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
            @error('name') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
        </div>

        <div class="flex items-center">
            <label class="inline-flex items-center gap-2.5 cursor-pointer md:pt-5">
                <input type="hidden" name="is_active" value="0">
                <input type="checkbox" name="is_active" value="1" @checked(old('is_active', $sizeGuide->is_active ?? true))
                       class="w-4 h-4 rounded border-surface-border text-primary-600 focus:ring-primary-500">
                <span class="text-xs font-bold text-charcoal-heading">دليل المقاسات مفعل</span>
            </label>
        </div>
    </div>

    <!-- Dynamic Measurement Table Builder -->
    <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
                <h3 class="text-sm font-bold text-charcoal-heading">جدول القياسات</h3>
                <p class="text-[11px] text-charcoal-muted">عدّل عناوين الأعمدة والصفوف حسب نوع القطعة.</p>
            </div>
            <div class="flex items-center gap-2">
                <button type="button" @click="addColumn()"
                        class="px-3.5 py-2 rounded-xl bg-accent-100 hover:bg-accent-200 text-charcoal-heading text-xs font-bold transition-colors cursor-pointer">
                    + إضافة عمود
                </button>
                <button type="button" @click="addRow()"
                        class="px-3.5 py-2 rounded-xl bg-secondary-50 hover:bg-secondary-100 text-secondary-700 border border-secondary-200 text-xs font-bold transition-colors cursor-pointer">
                    + إضافة صف
                </button>
            </div>
        </div>

        @php
            $tableError = $errors->first('headers') ?: $errors->first('headers.*') ?: $errors->first('rows') ?: $errors->first('rows.*') ?: $errors->first('rows.*.*');
        @endphp
        @if($tableError)
            <p class="text-xs text-primary-700 font-bold">{{ $tableError }}</p>
        @endif

        <div class="overflow-x-auto border border-surface-border rounded-2xl">
            <table class="w-full text-start text-xs">
                <thead class="bg-canvas-base border-b border-surface-border">
                    <tr>
                        <template x-for="(header, colIdx) in headers" :key="'h-' + colIdx">
                            <th class="p-2.5 min-w-[130px]">
                                <div class="flex items-center gap-1.5">
                                    <input type="text"
                                           :name="'headers[' + colIdx + ']'"
                                           x-model="headers[colIdx]"
                                           required
                                           class="w-full px-3 py-1.5 text-xs font-bold bg-white border border-surface-border rounded-lg text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">
                                    <button type="button"
                                            x-show="headers.length > 2"
                                            @click="removeColumn(colIdx)"
                                            class="w-9 h-9 rounded-lg bg-primary-50 hover:bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 cursor-pointer"
                                            title="حذف العمود">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                    </button>
                                </div>
                            </th>
                        </template>
                        <th class="p-2.5 w-12"></th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-border bg-white">
                    <template x-for="(row, rowIdx) in rows" :key="'r-' + rowIdx">
                        <tr>
                            <template x-for="(header, colIdx) in headers" :key="'c-' + rowIdx + '-' + colIdx">
                                <td class="p-2.5">
                                    <input type="text"
                                           :name="'rows[' + rowIdx + '][' + colIdx + ']'"
                                           x-model="rows[rowIdx][colIdx]"
                                           class="w-full px-3 py-1.5 text-xs bg-canvas-base border border-surface-border rounded-lg text-charcoal-heading tabular-nums focus:outline-none focus:ring-0 focus:border-primary-600">
                                </td>
                            </template>
                            <td class="p-2.5 text-center">
                                <button type="button"
                                        x-show="rows.length > 1"
                                        @click="removeRow(rowIdx)"
                                        class="w-9 h-9 rounded-lg bg-primary-50 hover:bg-primary-100 text-primary-700 inline-flex items-center justify-center cursor-pointer"
                                        title="حذف الصف">
                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                </button>
                            </td>
                        </tr>
                    </template>
                </tbody>
            </table>
        </div>
    </div>

    <div>
        <label for="notes" class="block text-xs font-bold text-charcoal-heading mb-2">ملاحظات القياس وطريقة الأخذ</label>
        <textarea id="notes" name="notes" rows="3" placeholder="مثال: المقاسات بالسنتيمتر، إذا كنت بين مقاسين يُنصح باختيار المقاس الأكبر."
                  class="w-full px-4 py-2.5 text-sm bg-canvas-base border border-surface-border rounded-xl text-charcoal-heading focus:outline-none focus:ring-0 focus:border-primary-600">{{ old('notes', $sizeGuide->notes ?? '') }}</textarea>
        @error('notes') <p class="text-[11px] text-primary-700 mt-1 font-bold">{{ $message }}</p> @enderror
    </div>
</div>
