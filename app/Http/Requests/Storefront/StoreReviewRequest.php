<?php

declare(strict_types=1);

namespace App\Http\Requests\Storefront;

use App\Enums\Product\FitFeedback;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReviewRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'product_id' => ['required', 'integer', Rule::exists('products', 'id')->whereNull('deleted_at')->where('is_active', true)],
            'rating' => ['required', 'numeric', 'min:1', 'max:5'],
            'fit_feedback' => ['nullable', 'string', Rule::in(FitFeedback::values())],
            'comment' => ['nullable', 'string', 'max:1000'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'product_id.required' => 'معرّف المنتج مطلوب.',
            'product_id.integer' => 'معرّف المنتج غير صالح.',
            'product_id.exists' => 'المنتج المحدد غير موجود.',
            'rating.required' => 'يرجى تحديد التقييم بالنجوم.',
            'rating.numeric' => 'قيمة التقييم يجب أن تكون رقماً.',
            'rating.min' => 'الحد الأدنى للتقييم هو نجمة واحدة.',
            'rating.max' => 'الحد الأقصى للتقييم هو 5 نجوم.',
            'fit_feedback.in' => 'اختيار ملاءمة المقاس غير صالح.',
            'comment.string' => 'التعليق يجب أن يكون نصاً.',
            'comment.max' => 'يجب ألا يتجاوز التعليق 1000 حرف.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'product_id' => 'المنتج',
            'rating' => 'التقييم',
            'fit_feedback' => 'تقييم المقاس',
            'comment' => 'التعليق',
        ];
    }
}
