@component('mail::message')
# عاد هذا التصميم إلى المخزون

مرحباً،

يسعدنا إبلاغك بتوفر القطعة التي انتظرتها من **{{ settings('site_name', 'حورس للأزياء') }}**:

- **المنتج:** {{ $product?->name }}
@if($variant->color || $variant->size)
- **الخيار المتوفر:** {{ implode(' / ', array_filter([$variant->color?->name, $variant->size?->name])) }}
@endif
- **السعر:** {{ number_format((float) $variant->effective_price, 0) }} ج.م

@if($product)
@component('mail::button', ['url' => route('product.show', $product->slug ?: $product->id)])
تسوق القطعة الآن
@endcomponent
@endif

شكراً لاختيارك **{{ settings('site_name', 'حورس للأزياء') }}**.
@endcomponent
