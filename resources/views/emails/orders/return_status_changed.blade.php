@component('mail::message')
# تحديث حالة طلب {{ $returnRequest->type->label() }}

مرحباً {{ $returnRequest->user?->name ?? 'عميلنا العزيز' }}،

نود إعلامك بتحديث حالة طلبك رقم **{{ $returnRequest->request_number }}** المرتبط بالطلب **{{ $returnRequest->order?->public_order_id ?? $returnRequest->order?->order_number }}**:

- **الحالة الحالية:** {{ $returnRequest->status->label() }}
- **نوع الطلب:** {{ $returnRequest->type->label() }}
@if((float) $returnRequest->refund_amount > 0)
- **قيمة الاسترداد المتوقعة:** {{ number_format((float) $returnRequest->refund_amount, 2) }} ج.م
@endif
@if($returnRequest->admin_notes)
- **ملاحظات الإدارة:** {{ $returnRequest->admin_notes }}
@endif

@component('mail::button', ['url' => route('account.returns.show', $returnRequest->id)])
متابعة تفاصيل الطلب
@endcomponent

شكراً لتسوقك من **{{ settings('site_name', 'حورس للأزياء') }}**.
@endcomponent
