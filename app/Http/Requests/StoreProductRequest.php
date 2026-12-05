<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\Product\Gender;
use App\Models\Color;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('stock_quantity') && ! $this->has('quantity')) {
            $this->merge(['quantity' => $this->input('stock_quantity')]);
        } elseif ($this->has('quantity') && ! $this->has('stock_quantity')) {
            $this->merge(['stock_quantity' => $this->input('quantity')]);
        }

        if ($this->has('keywords') && is_string($this->input('keywords'))) {
            $rawKeywords = trim((string) $this->input('keywords'));
            $parsedKeywords = $rawKeywords === ''
                ? null
                : array_values(array_filter(array_map('trim', explode(',', str_replace('،', ',', $rawKeywords)))));

            $this->merge(['keywords' => $parsedKeywords]);
        }

        if ($this->has('variants') && is_array($this->input('variants'))) {
            $normalizedVariants = [];
            foreach ($this->input('variants') as $key => $row) {
                if (! is_array($row)) {
                    $normalizedVariants[$key] = $row;

                    continue;
                }
                $row['is_active'] = filter_var($row['is_active'] ?? true, FILTER_VALIDATE_BOOLEAN);
                $normalizedVariants[$key] = $row;
            }
            $this->merge(['variants' => $normalizedVariants]);
        }

        $this->merge([
            'featured' => $this->boolean('featured', false),
            'is_active' => $this->has('is_active') ? $this->boolean('is_active') : false,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['nullable', 'integer', Rule::exists('brands', 'id')->whereNull('deleted_at')],
            'section_id' => ['nullable', 'integer', 'exists:sections,id'],
            'name' => ['required', 'string', 'max:255'],
            'sku' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string'],
            'keywords' => ['nullable', 'array'],
            'gender' => ['nullable', 'string', Rule::in(Gender::values())],
            'season' => ['nullable', 'string', 'max:64'],
            'fit' => ['nullable', 'string', 'max:64'],
            'material' => ['nullable', 'string', 'max:255'],
            'care_instructions' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'discount_price' => ['nullable', 'numeric', 'min:0', 'lt:price'],
            'stock_quantity' => ['required', 'integer', 'min:0'],
            'quantity' => ['nullable', 'integer', 'min:0'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:5120'],
            'slug' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'featured' => ['nullable', 'boolean'],
            'is_active' => ['nullable', 'boolean'],
            'variants_submitted' => ['nullable', 'boolean'],
            'variants' => ['nullable', 'array'],
            'variants.*' => ['array'],
            'variants.*.id' => ['nullable', 'integer'],
            'variants.*.color_id' => ['nullable', 'integer', 'exists:colors,id'],
            'variants.*.size_id' => ['nullable', 'integer', 'exists:sizes,id'],
            'variants.*.sku' => ['nullable', 'string', 'max:100'],
            'variants.*.barcode' => ['nullable', 'string', 'max:100'],
            'variants.*.price' => ['nullable', 'numeric', 'min:0'],
            'variants.*.stock_quantity' => ['required', 'integer', 'min:0'],
            'variants.*.is_active' => ['nullable', 'boolean'],
            'color_images' => ['nullable', 'array'],
            'color_images.*' => ['nullable', 'array'],
            'color_images.*.*' => ['image', 'mimes:jpeg,png,jpg,webp', 'max:5120'],
            'delete_image_ids' => ['nullable', 'array'],
            'delete_image_ids.*' => ['integer', 'exists:product_images,id'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $productId = $this->productIdForVariantValidation();
            $variants = $this->input('variants', []);

            if (is_array($variants) && $variants !== []) {
                $seenPairs = [];
                $seenSkus = [];
                $seenBarcodes = [];

                foreach ($variants as $index => $row) {
                    if (! is_array($row)) {
                        continue;
                    }

                    $colorId = isset($row['color_id']) && $row['color_id'] !== '' ? (int) $row['color_id'] : 0;
                    $sizeId = isset($row['size_id']) && $row['size_id'] !== '' ? (int) $row['size_id'] : 0;
                    $pairKey = "{$colorId}:{$sizeId}";

                    if (isset($seenPairs[$pairKey])) {
                        $validator->errors()->add("variants.{$index}.size_id", 'يوجد متغير مكرر بنفس اللون والمقاس.');
                    }
                    $seenPairs[$pairKey] = true;

                    $variantId = isset($row['id']) && $row['id'] !== '' ? (int) $row['id'] : null;

                    if ($variantId !== null) {
                        if ($productId === null) {
                            $validator->errors()->add("variants.{$index}.id", 'لا يمكن ربط معرف متغير موجود عند إنشاء منتج جديد.');
                        } else {
                            $belongsToProduct = ProductVariant::query()
                                ->withTrashed()
                                ->whereKey($variantId)
                                ->where('product_id', $productId)
                                ->exists();

                            if (! $belongsToProduct) {
                                $validator->errors()->add("variants.{$index}.id", 'المتغير المحدد لا ينتمي لهذا المنتج.');
                            }
                        }
                    }

                    $sku = isset($row['sku']) ? trim((string) $row['sku']) : '';
                    if ($sku !== '') {
                        if (isset($seenSkus[strtolower($sku)])) {
                            $validator->errors()->add("variants.{$index}.sku", 'رمز SKU مكرر داخل قائمة المتغيرات.');
                        }
                        $seenSkus[strtolower($sku)] = true;

                        $skuExists = ProductVariant::query()
                            ->withTrashed()
                            ->where('sku', $sku)
                            ->when($productId !== null, static fn ($q) => $q->where('product_id', '!=', $productId))
                            ->exists();

                        if ($skuExists) {
                            $validator->errors()->add("variants.{$index}.sku", 'رمز SKU مستخدم بالفعل لمتغير آخر.');
                        }
                    }

                    $barcode = isset($row['barcode']) ? trim((string) $row['barcode']) : '';
                    if ($barcode !== '') {
                        if (isset($seenBarcodes[strtolower($barcode)])) {
                            $validator->errors()->add("variants.{$index}.barcode", 'الباركود مكرر داخل قائمة المتغيرات.');
                        }
                        $seenBarcodes[strtolower($barcode)] = true;

                        $barcodeExists = ProductVariant::query()
                            ->withTrashed()
                            ->where('barcode', $barcode)
                            ->when($productId !== null, static fn ($q) => $q->where('product_id', '!=', $productId))
                            ->exists();

                        if ($barcodeExists) {
                            $validator->errors()->add("variants.{$index}.barcode", 'الباركود مستخدم بالفعل لمتغير آخر.');
                        }
                    }
                }
            }

            $colorImages = $this->file('color_images', []);
            if (is_array($colorImages) && $colorImages !== []) {
                $colorKeys = [];
                foreach (array_keys($colorImages) as $key) {
                    if ($key !== 'general' && $key !== '' && $key !== 0 && $key !== '0') {
                        $colorKeys[] = (int) $key;
                    }
                }

                if ($colorKeys !== []) {
                    $existingColors = Color::query()->whereIn('id', $colorKeys)->pluck('id')->all();
                    foreach ($colorKeys as $colorKey) {
                        if (! in_array($colorKey, $existingColors, true)) {
                            $validator->errors()->add("color_images.{$colorKey}", 'اللون المحدد لرفع الصور غير موجود.');
                        }
                    }
                }
            }

            $deleteIds = $this->input('delete_image_ids', []);
            if ($productId !== null && is_array($deleteIds) && $deleteIds !== []) {
                $validCount = ProductImage::query()
                    ->where('product_id', $productId)
                    ->whereIn('id', $deleteIds)
                    ->count();

                if ($validCount !== count(array_unique(array_map('intval', $deleteIds)))) {
                    $validator->errors()->add('delete_image_ids', 'بعض الصور المحددة للحذف لا تنتمي لهذا المنتج.');
                }
            }
        });
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'category_id.required' => 'يرجى اختيار التصنيف الرئيسي للمنتج.',
            'category_id.integer' => 'معرف التصنيف غير صالح.',
            'category_id.exists' => 'التصنيف المختار غير موجود.',
            'brand_id.integer' => 'معرف الماركة غير صالح.',
            'brand_id.exists' => 'الماركة المختارة غير موجودة أو مؤرشفة.',
            'section_id.integer' => 'معرف القسم غير صالح.',
            'section_id.exists' => 'القسم المختار غير موجود.',
            'name.required' => 'يرجى إدخال اسم المنتج.',
            'name.string' => 'اسم المنتج يجب أن يكون نصاً.',
            'name.max' => 'اسم المنتج طويل جداً (الحد الأقصى 255 حرف).',
            'sku.max' => 'رمز الموديل (SKU) يجب ألا يتجاوز 100 حرف.',
            'keywords.array' => 'صيغة الكلمات المفتاحية غير صالحة.',
            'gender.in' => 'الفئة المستهدفة المختارة غير صالحة.',
            'season.max' => 'اسم الموسم يجب ألا يتجاوز 64 حرفاً.',
            'fit.max' => 'وصف القصة (Fit) يجب ألا يتجاوز 64 حرفاً.',
            'material.max' => 'اسم الخامة يجب ألا يتجاوز 255 حرفاً.',
            'price.required' => 'يرجى تحديد سعر المنتج.',
            'price.numeric' => 'يجب أن يكون السعر رقماً صحيحاً أو عشرياً.',
            'price.min' => 'لا يمكن أن يكون السعر أقل من صفر.',
            'discount_price.numeric' => 'يجب أن يكون سعر الخصم رقماً.',
            'discount_price.min' => 'لا يمكن أن يكون سعر الخصم أقل من صفر.',
            'discount_price.lt' => 'يجب أن يكون سعر الخصم أقل من السعر الأساسي للمنتج.',
            'stock_quantity.required' => 'يرجى تحديد كمية المخزون المتوفرة.',
            'stock_quantity.integer' => 'كمية المخزون يجب أن تكون رقماً صحيحاً.',
            'stock_quantity.min' => 'كمية المخزون لا يمكن أن تكون سالبة.',
            'quantity.integer' => 'الكمية يجب أن تكون رقماً صحيحاً.',
            'quantity.min' => 'الكمية لا يمكن أن تكون سالبة.',
            'image.image' => 'الملف المرفوع يجب أن يكون صورة.',
            'image.mimes' => 'صيغة الصورة يجب أن تكون: jpeg, png, jpg, gif, webp.',
            'image.max' => 'حجم الصورة يجب ألا يتجاوز 5 ميجابايت.',
            'slug.max' => 'الرابط الدائم (Slug) يجب ألا يتجاوز 255 حرفاً.',
            'sort_order.integer' => 'ترتيب العرض يجب أن يكون رقماً صحيحاً.',
            'sort_order.min' => 'ترتيب العرض لا يمكن أن يكون سالباً.',
            'variants.array' => 'صيغة قائمة المتغيرات غير صالحة.',
            'variants.*.array' => 'بيانات أحد المتغيرات غير صالحة.',
            'variants.*.id.integer' => 'معرف المتغير غير صالح.',
            'variants.*.color_id.integer' => 'معرف اللون غير صالح.',
            'variants.*.color_id.exists' => 'أحد الألوان المختارة للمتغيرات غير موجود.',
            'variants.*.size_id.integer' => 'معرف المقاس غير صالح.',
            'variants.*.size_id.exists' => 'أحد المقاسات المختارة للمتغيرات غير موجود.',
            'variants.*.sku.max' => 'رمز SKU للمتغير يجب ألا يتجاوز 100 حرف.',
            'variants.*.barcode.max' => 'باركود المتغير يجب ألا يتجاوز 100 حرف.',
            'variants.*.price.numeric' => 'سعر المتغير يجب أن يكون رقماً.',
            'variants.*.price.min' => 'سعر المتغير لا يمكن أن يكون سالباً.',
            'variants.*.stock_quantity.required' => 'يرجى إدخال كمية المخزون لكل متغير.',
            'variants.*.stock_quantity.integer' => 'مخزون المتغير يجب أن يكون رقماً صحيحاً.',
            'variants.*.stock_quantity.min' => 'مخزون المتغير لا يمكن أن يكون سالباً.',
            'color_images.array' => 'صيغة ملفات صور الألوان غير صالحة.',
            'color_images.*.array' => 'صيغة مجموعة صور اللون غير صالحة.',
            'color_images.*.*.image' => 'كل ملف مرفوع في صور الألوان يجب أن يكون صورة صالحة.',
            'color_images.*.*.mimes' => 'صيغ صور الألوان المسموحة: jpeg, png, jpg, webp.',
            'color_images.*.*.max' => 'حجم صورة اللون يجب ألا يتجاوز 5 ميجابايت.',
            'delete_image_ids.array' => 'صيغة الصور المحددة للحذف غير صالحة.',
            'delete_image_ids.*.integer' => 'معرف الصورة المحددة للحذف غير صالح.',
            'delete_image_ids.*.exists' => 'الصورة المحددة للحذف غير موجودة.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'category_id' => 'التصنيف',
            'brand_id' => 'الماركة',
            'section_id' => 'القسم',
            'name' => 'اسم المنتج',
            'sku' => 'رمز المنتج',
            'description' => 'وصف المنتج',
            'keywords' => 'الكلمات المفتاحية',
            'gender' => 'الفئة المستهدفة',
            'season' => 'الموسم',
            'fit' => 'القصة',
            'material' => 'الخامة',
            'care_instructions' => 'تعليمات العناية',
            'price' => 'السعر الأساسي',
            'discount_price' => 'سعر الخصم',
            'stock_quantity' => 'المخزون',
            'quantity' => 'الكمية',
            'image' => 'الصورة الرئيسية',
            'slug' => 'الرابط الدائم',
            'sort_order' => 'ترتيب العرض',
            'variants' => 'المتغيرات',
            'color_images' => 'صور الألوان',
            'delete_image_ids' => 'الصور المحددة للحذف',
        ];
    }

    protected function productIdForVariantValidation(): ?int
    {
        return null;
    }
}
