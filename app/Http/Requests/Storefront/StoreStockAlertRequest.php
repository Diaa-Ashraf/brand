<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class StoreStockAlertRequest extends FormRequest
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
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'variant_id' => ['nullable', 'integer', 'exists:product_variants,id'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'product_id.required' => 'المنتج مطلوب لتفعيل التنبيه.',
            'product_id.integer' => 'معرف المنتج غير صالح.',
            'product_id.exists' => 'المنتج المختار غير موجود.',
            'variant_id.integer' => 'معرف المقاس/اللون غير صالح.',
            'variant_id.exists' => 'المقاس أو اللون المختار غير موجود.',
            'email.required' => 'يرجى إدخال البريد الإلكتروني لإرسال التنبيه.',
            'email.email' => 'صيغة البريد الإلكتروني غير صحيحة.',
            'email.max' => 'البريد الإلكتروني يجب ألا يتجاوز 255 حرفاً.',
            'phone.string' => 'رقم الهاتف يجب أن يكون نصاً.',
            'phone.max' => 'رقم الهاتف يجب ألا يتجاوز 30 رقماً.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'product_id' => 'المنتج',
            'variant_id' => 'اللون والمقاس',
            'email' => 'البريد الإلكتروني',
            'phone' => 'رقم الهاتف',
        ];
    }
}
