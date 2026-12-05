<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class ApplyCouponRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'coupon_code' => trim((string) $this->input('coupon_code', '')),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'coupon_code' => ['required', 'string', 'max:64'],
            'product_id' => ['nullable', 'integer', 'min:1'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'coupon_code.required' => 'يرجى إدخال أو اختيار كود الكوبون.',
            'coupon_code.string' => 'كود الكوبون غير صالح.',
            'coupon_code.max' => 'كود الكوبون طويل جداً.',
            'product_id.integer' => 'معرف المنتج غير صالح.',
            'product_id.min' => 'معرف المنتج غير صالح.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'coupon_code' => 'كود الكوبون',
            'product_id' => 'المنتج',
        ];
    }
}
