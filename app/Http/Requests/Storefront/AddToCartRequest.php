<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class AddToCartRequest extends FormRequest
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
            'quantity' => ['nullable', 'integer', 'min:1', 'max:99'],
            'notes' => ['nullable', 'string', 'max:500'],
            'variant_id' => ['nullable', 'integer', 'min:1', 'exists:product_variants,id'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'quantity.integer' => 'الكمية يجب أن تكون رقماً صحيحاً.',
            'quantity.min' => 'أقل كمية مسموح بها هي قطعة واحدة.',
            'quantity.max' => 'أقصى كمية في المرة الواحدة هي 99 قطعة.',
            'notes.string' => 'الملاحظات يجب أن تكون نصاً.',
            'notes.max' => 'الملاحظات يجب ألا تتجاوز 500 حرف.',
            'variant_id.integer' => 'معرف اللون/المقاس غير صالح.',
            'variant_id.min' => 'معرف اللون/المقاس غير صالح.',
            'variant_id.exists' => 'اللون أو المقاس المختار غير موجود.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'quantity' => 'الكمية',
            'notes' => 'الملاحظات',
            'variant_id' => 'اللون والمقاس',
        ];
    }
}
