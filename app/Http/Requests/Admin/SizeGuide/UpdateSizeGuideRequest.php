<?php

declare(strict_types=1);

namespace App\Http\Requests\Admin\SizeGuide;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class UpdateSizeGuideRequest extends FormRequest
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
            'name' => ['required', 'string', 'max:255'],
            'headers' => ['required', 'array', 'min:2'],
            'headers.*' => ['required', 'string', 'max:100'],
            'rows' => ['required', 'array', 'min:1'],
            'rows.*' => ['required', 'array', 'min:2'],
            'rows.*.*' => ['nullable', 'string', 'max:100'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $rows = $this->input('rows', []);
                if (! is_array($rows)) {
                    return;
                }

                $hasNonEmptyRow = false;
                foreach ($rows as $row) {
                    if (! is_array($row)) {
                        continue;
                    }
                    foreach ($row as $cell) {
                        if (trim((string) $cell) !== '') {
                            $hasNonEmptyRow = true;

                            break 2;
                        }
                    }
                }

                if (! $hasNonEmptyRow) {
                    $validator->errors()->add('rows', 'يجب إدخال بيانات في صف واحد على الأقل من جدول المقاسات.');
                }
            },
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => 'اسم دليل المقاسات مطلوب.',
            'name.string' => 'اسم دليل المقاسات يجب أن يكون نصاً.',
            'name.max' => 'اسم دليل المقاسات يجب ألا يتجاوز 255 حرفاً.',
            'headers.required' => 'أعمدة جدول المقاسات مطلوبة.',
            'headers.array' => 'تنسيق أعمدة الجدول غير صحيح.',
            'headers.min' => 'يجب إدخال عمودين على الأقل في جدول المقاسات.',
            'headers.*.required' => 'عنوان العمود لا يمكن أن يكون فارغاً.',
            'headers.*.string' => 'عنوان العمود يجب أن يكون نصاً.',
            'headers.*.max' => 'عنوان العمود يجب ألا يتجاوز 100 حرف.',
            'rows.required' => 'يجب إضافة صف واحد على الأقل من المقاسات.',
            'rows.array' => 'تنسيق صفوف الجدول غير صحيح.',
            'rows.min' => 'يجب إضافة صف واحد على الأقل من المقاسات.',
            'rows.*.required' => 'بيانات الصف مطلوبة.',
            'rows.*.array' => 'تنسيق الصف غير صحيح.',
            'rows.*.min' => 'كل صف يجب أن يحتوي على عمودين على الأقل.',
            'rows.*.*.string' => 'قيمة الخلية يجب أن تكون نصاً.',
            'rows.*.*.max' => 'قيمة الخلية يجب ألا تتجاوز 100 حرف.',
            'notes.string' => 'الملاحظات يجب أن تكون نصاً.',
            'notes.max' => 'الملاحظات يجب ألا تتجاوز 1000 حرف.',
            'is_active.boolean' => 'حالة التفعيل غير صالحة.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'اسم دليل المقاسات',
            'headers' => 'أعمدة الجدول',
            'rows' => 'صفوف الجدول',
            'notes' => 'ملاحظات القياس',
            'is_active' => 'حالة التفعيل',
        ];
    }
}
