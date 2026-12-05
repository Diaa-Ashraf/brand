<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Attribute;

use Illuminate\Foundation\Http\FormRequest;

class UpdateColorRequest extends FormRequest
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
        return [
            'name' => ['required', 'string', 'max:100'],
            'hex' => ['required', 'regex:/^#[0-9A-Fa-f]{6}$/'],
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
            'name.required' => 'اسم اللون مطلوب.',
            'name.max' => 'اسم اللون يجب ألا يتجاوز 100 حرف.',
            'hex.required' => 'كود اللون (Hex) مطلوب.',
            'hex.regex' => 'كود اللون يجب أن يكون بصيغة Hex صحيحة مثل #B5502F.',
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
            'name' => 'اسم اللون',
            'hex' => 'كود اللون',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'حالة التفعيل',
        ];
    }
}
