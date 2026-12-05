<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class AddLookbookToCartRequest extends FormRequest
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
            'variants' => ['nullable', 'array'],
            'variants.*' => ['nullable', 'integer', 'min:1'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'variants.array' => 'تنسيق اختيارات المقاسات والألوان غير صالح.',
            'variants.*.integer' => 'معرف اللون والمقاس المختار غير صالح.',
            'variants.*.min' => 'معرف اللون والمقاس المختار غير صالح.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'variants' => 'اختيارات الإطلالة',
            'variants.*' => 'اللون والمقاس',
        ];
    }
}
