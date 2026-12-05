<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Collection;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCollectionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $collectionId = (int) $this->route('collection');

        return [
            'section_id' => ['nullable', 'integer', 'exists:sections,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('collections', 'slug')->ignore($collectionId)],
            'season' => ['nullable', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:2000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
            'starts_at' => ['nullable', 'date'],
            'ends_at' => ['nullable', 'date', 'after_or_equal:starts_at'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'product_ids' => ['nullable', 'array'],
            'product_ids.*' => ['integer', 'exists:products,id'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'section_id.integer' => 'القسم الرئيسي المختار غير صالح.',
            'section_id.exists' => 'القسم الرئيسي المختار غير موجود.',
            'name.required' => 'اسم المجموعة مطلوب.',
            'name.string' => 'اسم المجموعة يجب أن يكون نصاً.',
            'name.max' => 'اسم المجموعة يجب ألا يتجاوز 255 حرفاً.',
            'slug.string' => 'الرابط المخصص يجب أن يكون نصاً.',
            'slug.max' => 'الرابط المخصص يجب ألا يتجاوز 255 حرفاً.',
            'slug.unique' => 'الرابط المخصص مستخدم لمجموعة أخرى بالفعل.',
            'season.string' => 'اسم الموسم يجب أن يكون نصاً.',
            'season.max' => 'اسم الموسم يجب ألا يتجاوز 100 حرف.',
            'description.string' => 'الوصف يجب أن يكون نصاً.',
            'description.max' => 'الوصف يجب ألا يتجاوز 2000 حرف.',
            'image.image' => 'الملف المرفوع يجب أن يكون صورة صالحة.',
            'image.mimes' => 'صيغ الصور المسموحة هي: jpeg, png, jpg, webp.',
            'image.max' => 'حجم الصورة يجب ألا يتجاوز 2 ميجابايت.',
            'starts_at.date' => 'تاريخ البدء غير صالح.',
            'ends_at.date' => 'تاريخ الانتهاء غير صالح.',
            'ends_at.after_or_equal' => 'تاريخ الانتهاء يجب أن يكون بعد أو يساوي تاريخ البدء.',
            'sort_order.integer' => 'ترتيب العرض يجب أن يكون رقماً صحيحاً.',
            'sort_order.min' => 'ترتيب العرض يجب ألا يقل عن صفر.',
            'is_active.boolean' => 'حالة التفعيل غير صالحة.',
            'product_ids.array' => 'قائمة المنتجات غير صالحة.',
            'product_ids.*.integer' => 'معرف أحد المنتجات المختارة غير صالح.',
            'product_ids.*.exists' => 'أحد المنتجات المختارة غير موجود.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'section_id' => 'القسم الرئيسي',
            'name' => 'اسم المجموعة',
            'slug' => 'الرابط المخصص',
            'season' => 'الموسم',
            'description' => 'الوصف',
            'image' => 'صورة المجموعة',
            'starts_at' => 'تاريخ البدء',
            'ends_at' => 'تاريخ الانتهاء',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'الحالة',
            'product_ids' => 'المنتجات',
        ];
    }
}
