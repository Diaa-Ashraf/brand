<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use App\Enums\Order\ReturnType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReturnRequest extends FormRequest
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
            'type' => ['required', Rule::enum(ReturnType::class)],
            'reason' => ['required', 'string', 'min:5', 'max:1000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.order_item_id' => ['required', 'integer', 'min:1'],
            'items.*.quantity' => ['nullable', 'integer', 'min:0', 'max:50'],
            'items.*.exchange_variant_id' => ['nullable', 'integer', 'min:1'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.required' => 'يرجى تحديد نوع الطلب (استرجاع أو استبدال).',
            'type.Illuminate\Validation\Rules\Enum' => 'نوع الطلب المختار غير صالح.',
            'reason.required' => 'يرجى كتابة سبب طلب الاسترجاع أو الاستبدال.',
            'reason.string' => 'سبب الطلب يجب أن يكون نصاً.',
            'reason.min' => 'يرجى كتابة سبب واضح لا يقل عن 5 أحرف.',
            'reason.max' => 'سبب الطلب يجب ألا يتجاوز 1000 حرف.',
            'items.required' => 'يرجى اختيار قطعة واحدة على الأقل.',
            'items.array' => 'بيانات القطع المختارة غير صالحة.',
            'items.min' => 'يرجى اختيار قطعة واحدة على الأقل.',
            'items.*.order_item_id.required' => 'معرف الصنف في الطلب مطلوب.',
            'items.*.order_item_id.integer' => 'معرف الصنف في الطلب غير صالح.',
            'items.*.order_item_id.min' => 'معرف الصنف في الطلب غير صالح.',
            'items.*.quantity.integer' => 'الكمية يجب أن تكون رقماً صحيحاً.',
            'items.*.quantity.min' => 'الكمية يجب ألا تقل عن صفر.',
            'items.*.quantity.max' => 'أقصى كمية في الطلب هي 50 قطعة.',
            'items.*.exchange_variant_id.integer' => 'معرف المقاس أو اللون البديل غير صالح.',
            'items.*.exchange_variant_id.min' => 'معرف المقاس أو اللون البديل غير صالح.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'type' => 'نوع الطلب',
            'reason' => 'سبب الاسترجاع أو الاستبدال',
            'items' => 'القطع المختارة',
            'items.*.order_item_id' => 'الصنف المطلوب',
            'items.*.quantity' => 'الكمية',
            'items.*.exchange_variant_id' => 'المقاس أو اللون البديل',
        ];
    }
}
