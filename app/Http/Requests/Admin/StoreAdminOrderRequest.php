<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StoreAdminOrderRequest extends FormRequest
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
            'user_id' => ['nullable', 'integer', 'exists:users,id'],
            'customer_name' => ['required', 'string', 'max:150'],
            'phone' => ['required', 'string', 'max:30'],
            'delivery_type' => ['required', 'in:delivery,pickup'],
            'branch_id' => ['nullable', 'integer', 'exists:branches,id'],
            'address' => ['required_if:delivery_type,delivery', 'nullable', 'string', 'max:500'],
            'payment_method' => ['required', 'string', 'max:50'],
            'status' => ['required', 'in:pending,under_review,confirmed,processing,ready_for_pickup,on_the_way,shipped,delivered,cancelled'],
            'order_source' => ['nullable', 'string', 'max:50'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.variant_id' => ['nullable', 'integer', 'exists:product_variants,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:999'],
            'items.*.portion_label' => ['nullable', 'string', 'max:100'],
            'items.*.price' => ['required', 'numeric', 'min:0'],
            'items.*.notes' => ['nullable', 'string', 'max:500'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'customer_name.required' => 'يرجى إدخال اسم العميل.',
            'phone.required' => 'يرجى إدخال رقم هاتف أو واتساب العميل.',
            'delivery_type.required' => 'يرجى اختيار نوع التوصيل أو الاستلام.',
            'delivery_type.in' => 'نوع الاستلام المختار غير صالح.',
            'address.required_if' => 'يرجى تحديد عنوان العميل لتجهيز طلب التوصيل.',
            'payment_method.required' => 'يرجى تحديد طريقة الدفع.',
            'status.required' => 'يرجى تحديد حالة الطلب الأولية.',
            'status.in' => 'حالة الطلب المختارة غير صالحة.',
            'items.required' => 'يرجى إضافة قطعة واحدة على الأقل للطلب.',
            'items.min' => 'يرجى إضافة قطعة واحدة على الأقل للطلب.',
            'items.*.product_id.required' => 'يرجى اختيار القطعة المطلوبة.',
            'items.*.product_id.exists' => 'أحد المنتجات المختارة غير موجود.',
            'items.*.variant_id.exists' => 'المقاس أو اللون المختار غير موجود.',
            'items.*.quantity.required' => 'يرجى إدخال الكمية المطلوبة.',
            'items.*.quantity.integer' => 'الكمية يجب أن تكون عدداً صحيحاً.',
            'items.*.quantity.min' => 'أقل كمية مسموح بها هي قطعة واحدة.',
            'items.*.price.required' => 'يرجى تحديد سعر القطعة.',
            'items.*.price.numeric' => 'السعر يجب أن يكون رقماً.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'customer_name' => 'اسم العميل',
            'phone' => 'رقم الهاتف',
            'delivery_type' => 'طريقة الاستلام',
            'branch_id' => 'الفرع',
            'address' => 'عنوان التوصيل',
            'payment_method' => 'طريقة الدفع',
            'status' => 'حالة الطلب',
            'items' => 'القطع',
            'items.*.product_id' => 'المنتج',
            'items.*.quantity' => 'الكمية',
            'items.*.price' => 'السعر',
        ];
    }
}
