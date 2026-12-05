<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\Attribute;

use App\Enums\Product\SizeType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateSizeRequest extends FormRequest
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
        $sizeId = (int) $this->route('size');

        return [
            'name' => [
                'required',
                'string',
                'max:50',
                Rule::unique('sizes', 'name')
                    ->where('type', $this->string('type', SizeType::CLOTHING->value)->toString())
                    ->ignore($sizeId),
            ],
            'type' => ['required', Rule::enum(SizeType::class)],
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
            'name.required' => 'اسم المقاس مطلوب.',
            'name.max' => 'اسم المقاس يجب ألا يتجاوز 50 حرفاً.',
            'name.unique' => 'هذا المقاس مسجل بالفعل لنفس النوع.',
            'type.required' => 'نوع المقاس مطلوب.',
            'type.Illuminate\Validation\Rules\Enum' => 'نوع المقاس المختار غير صالح.',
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
            'name' => 'المقاس',
            'type' => 'نوع المقاس',
            'sort_order' => 'ترتيب العرض',
            'is_active' => 'حالة التفعيل',
        ];
    }
}
