<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Order;

use App\Enums\Order\ReturnStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateReturnRequestStatusRequest extends FormRequest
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
            'status' => ['required', Rule::enum(ReturnStatus::class)],
            'admin_notes' => ['nullable', 'string', 'max:1000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'status.required' => 'يرجى اختيار الحالة الجديدة للطلب.',
            'status.Illuminate\Validation\Rules\Enum' => 'الحالة المختارة غير صالحة.',
            'admin_notes.string' => 'ملاحظات الإدارة يجب أن تكون نصاً.',
            'admin_notes.max' => 'ملاحظات الإدارة يجب ألا تتجاوز 1000 حرف.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'status' => 'حالة الطلب',
            'admin_notes' => 'ملاحظات الإدارة',
        ];
    }
}
