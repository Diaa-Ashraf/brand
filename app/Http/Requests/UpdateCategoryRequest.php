<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCategoryRequest extends FormRequest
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
        $categoryParam = $this->route('category');
        $categoryId = $categoryParam instanceof \App\Models\Category ? $categoryParam->id : (int) $categoryParam;

        return [
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('categories', 'slug')->ignore($categoryId)],
            'section_id' => ['nullable', 'integer', 'exists:sections,id'],
            'size_guide_id' => ['nullable', 'integer', 'exists:size_guides,id'],
            'parent_id' => ['nullable', 'integer', 'exists:categories,id', Rule::notIn([$categoryId])],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'اسم التصنيف مطلوب.',
            'name.string' => 'اسم التصنيف يجب أن يكون نصاً.',
            'name.max' => 'اسم التصنيف يجب ألا يتجاوز 255 حرفاً.',
            'slug.string' => 'الرابط المخصص يجب أن يكون نصاً.',
            'slug.max' => 'الرابط المخصص يجب ألا يتجاوز 255 حرفاً.',
            'slug.unique' => 'الرابط المخصص مستخدم لتصنيف آخر بالفعل.',
            'description.string' => 'الوصف يجب أن يكون نصاً.',
            'description.max' => 'الوصف يجب ألا يتجاوز 1000 حرف.',
            'section_id.integer' => 'معرف القسم الرئيسي غير صالح.',
            'section_id.exists' => 'القسم الرئيسي المختار غير موجود.',
            'size_guide_id.integer' => 'معرف دليل المقاسات غير صالح.',
            'size_guide_id.exists' => 'دليل المقاسات المختار غير موجود.',
            'parent_id.integer' => 'معرف التصنيف الأب غير صالح.',
            'parent_id.exists' => 'التصنيف الأب المختار غير موجود.',
            'parent_id.not_in' => 'لا يمكن اختيار نفس التصنيف كتصنيف أب.',
            'sort_order.integer' => 'ترتيب العرض يجب أن يكون رقماً صحيحاً.',
            'sort_order.min' => 'ترتيب العرض يجب أن يكون صفراً أو أكثر.',
            'is_active.boolean' => 'حالة التفعيل غير صالحة.',
            'image.image' => 'يجب أن يكون الملف المرفوع صورة صالحة.',
            'image.mimes' => 'صيغ الصور المسموحة هي: jpeg, png, jpg, webp.',
            'image.max' => 'حجم الصورة لا يجب أن يتجاوز 2 ميجابايت.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'اسم التصنيف',
            'slug' => 'الرابط المخصص',
            'description' => 'الوصف',
            'section_id' => 'القسم الرئيسي',
            'size_guide_id' => 'دليل المقاسات',
            'parent_id' => 'التصنيف الأب',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'حالة التفعيل',
            'image' => 'صورة التصنيف',
        ];
    }
}
