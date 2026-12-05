<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use Illuminate\Foundation\Http\FormRequest;

class AddBundleToCartRequest extends FormRequest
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
            'bundle_id' => ['required', 'integer', 'min:1'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'bundle_id.required' => 'يرجى تحديد الباقة المطلوبة.',
            'bundle_id.integer' => 'معرف الباقة غير صالح.',
            'bundle_id.min' => 'معرف الباقة غير صالح.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'bundle_id' => 'الباقة',
        ];
    }
}
