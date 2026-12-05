<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Lookbook;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateLookbookRequest extends FormRequest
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
        $lookbookId = (int) $this->route('lookbook');

        return [
            'collection_id' => ['nullable', 'integer', 'exists:collections,id'],
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('lookbooks', 'slug')->ignore($lookbookId)],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:3072'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['nullable', 'boolean'],
            'items' => ['nullable', 'array'],
            'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.x_percent' => ['required', 'numeric', 'min:0', 'max:100'],
            'items.*.y_percent' => ['required', 'numeric', 'min:0', 'max:100'],
            'items.*.note' => ['nullable', 'string', 'max:120'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'collection_id.integer' => 'المجموعة المختارة غير صالحة.',
            'collection_id.exists' => 'المجموعة المختارة غير موجودة.',
            'title.required' => 'عنوان الإطلالة مطلوب.',
            'title.string' => 'عنوان الإطلالة يجب أن يكون نصاً.',
            'title.max' => 'عنوان الإطلالة يجب ألا يتجاوز 255 حرفاً.',
            'slug.string' => 'الرابط المخصص يجب أن يكون نصاً.',
            'slug.max' => 'الرابط المخصص يجب ألا يتجاوز 255 حرفاً.',
            'slug.unique' => 'الرابط المخصص مستخدم لإطلالة أخرى بالفعل.',
            'subtitle.string' => 'العنوان الفرعي يجب أن يكون نصاً.',
            'subtitle.max' => 'العنوان الفرعي يجب ألا يتجاوز 255 حرفاً.',
            'description.string' => 'الوصف يجب أن يكون نصاً.',
            'description.max' => 'الوصف يجب ألا يتجاوز 2000 حرف.',
            'image.image' => 'الملف المرفوع يجب أن يكون صورة صالحة.',
            'image.mimes' => 'صيغ الصور المسموحة هي: jpeg, png, jpg, webp.',
            'image.max' => 'حجم صورة الإطلالة يجب ألا يتجاوز 3 ميجابايت.',
            'sort_order.integer' => 'ترتيب العرض يجب أن يكون رقماً صحيحاً.',
            'sort_order.min' => 'ترتيب العرض يجب ألا يقل عن صفر.',
            'is_active.boolean' => 'حالة التفعيل غير صالحة.',
            'items.array' => 'قائمة قطع الإطلالة غير صالحة.',
            'items.*.product_id.required' => 'يجب تحديد المنتج لكل نقطة على الصورة.',
            'items.*.product_id.integer' => 'معرف المنتج غير صالح.',
            'items.*.product_id.exists' => 'أحد المنتجات المرتبطة غير موجود.',
            'items.*.x_percent.required' => 'الإحداثي الأفقي X مطلوب.',
            'items.*.x_percent.numeric' => 'الإحداثي الأفقي X يجب أن يكون رقماً.',
            'items.*.x_percent.min' => 'الإحداثي الأفقي X يجب أن يكون 0 على الأقل.',
            'items.*.x_percent.max' => 'الإحداثي الأفقي X يجب ألا يتجاوز 100.',
            'items.*.y_percent.required' => 'الإحداثي الرأسي Y مطلوب.',
            'items.*.y_percent.numeric' => 'الإحداثي الرأسي Y يجب أن يكون رقماً.',
            'items.*.y_percent.min' => 'الإحداثي الرأسي Y يجب أن يكون 0 على الأقل.',
            'items.*.y_percent.max' => 'الإحداثي الرأسي Y يجب ألا يتجاوز 100.',
            'items.*.note.string' => 'ملاحظة التنسيق يجب أن تكون نصاً.',
            'items.*.note.max' => 'ملاحظة التنسيق يجب ألا تتجاوز 120 حرفاً.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'collection_id' => 'المجموعة',
            'title' => 'عنوان الإطلالة',
            'slug' => 'الرابط المخصص',
            'subtitle' => 'العنوان الفرعي',
            'description' => 'الوصف',
            'image' => 'صورة الإطلالة',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'الحالة',
            'items' => 'قطع الإطلالة',
        ];
    }
}
