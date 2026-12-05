<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Section;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateSectionRequest extends FormRequest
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
        $sectionId = (int) $this->route('section');

        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('sections', 'slug')->ignore($sectionId)],
            'description' => ['nullable', 'string', 'max:1000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'اسم القسم الرئيسي مطلوب.',
            'name.max' => 'اسم القسم يجب ألا يتجاوز 255 حرفاً.',
            'slug.max' => 'الرابط المخصص يجب ألا يتجاوز 255 حرفاً.',
            'slug.unique' => 'الرابط المخصص مستخدم لقسم آخر بالفعل.',
            'description.max' => 'الوصف يجب ألا يتجاوز 1000 حرف.',
            'image.image' => 'الملف المرفوع يجب أن يكون صورة صالحة.',
            'image.mimes' => 'صيغ الصور المسموحة هي: jpeg, png, jpg, webp.',
            'image.max' => 'حجم الصورة يجب ألا يتجاوز 2 ميجابايت.',
            'sort_order.integer' => 'ترتيب العرض يجب أن يكون رقماً صحيحاً.',
            'sort_order.min' => 'ترتيب العرض يجب أن يكون صفراً أو أكثر.',
            'is_active.boolean' => 'حالة التفعيل غير صالحة.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'اسم القسم',
            'slug' => 'الرابط المخصص',
            'description' => 'الوصف',
            'image' => 'صورة القسم',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'حالة التفعيل',
        ];
    }
}
