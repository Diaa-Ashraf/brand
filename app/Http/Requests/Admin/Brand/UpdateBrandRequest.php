<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Brand;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBrandRequest extends FormRequest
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
        $brandId = (int) $this->route('brand');

        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('brands', 'slug')->ignore($brandId)],
            'description' => ['nullable', 'string', 'max:1000'],
            'website' => ['nullable', 'url', 'max:500'],
            'logo' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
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
            'name.required' => 'اسم العلامة التجارية مطلوب.',
            'name.max' => 'اسم العلامة التجارية يجب ألا يتجاوز 255 حرفاً.',
            'slug.max' => 'الرابط المخصص يجب ألا يتجاوز 255 حرفاً.',
            'slug.unique' => 'الرابط المخصص مستخدم لعلامة تجارية أخرى بالفعل.',
            'description.max' => 'الوصف يجب ألا يتجاوز 1000 حرف.',
            'website.url' => 'رابط الموقع يجب أن يكون رابطاً صحيحاً.',
            'website.max' => 'رابط الموقع يجب ألا يتجاوز 500 حرف.',
            'logo.image' => 'الملف المرفوع للشعار يجب أن يكون صورة صالحة.',
            'logo.mimes' => 'صيغ الشعار المسموحة هي: jpeg, png, jpg, webp.',
            'logo.max' => 'حجم الشعار يجب ألا يتجاوز 2 ميجابايت.',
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
            'name' => 'اسم العلامة التجارية',
            'slug' => 'الرابط المخصص',
            'description' => 'الوصف',
            'website' => 'الموقع الإلكتروني',
            'logo' => 'شعار العلامة التجارية',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'حالة التفعيل',
        ];
    }
}
