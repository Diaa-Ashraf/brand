@props(['product'])

@php
    $swatches = [];
    if ($product->relationLoaded('variants')) {
        $colorImages = $product->relationLoaded('images')
            ? $product->images->whereNotNull('color_id')->groupBy('color_id')
            : collect();

        $seenColorIds = [];
        foreach ($product->variants as $variant) {
            if (! $variant->is_active || ! $variant->color_id) {
                continue;
            }
            if (isset($seenColorIds[$variant->color_id])) {
                continue;
            }
            $color = $variant->relationLoaded('color') ? $variant->color : null;
            if (! $color) {
                continue;
            }
            $seenColorIds[$variant->color_id] = true;
            $matchedImage = $colorImages->get($variant->color_id)?->first();
            $swatches[] = [
                'id' => $color->id,
                'name' => $color->name,
                'hex' => $color->hex,
                'image' => $matchedImage?->image_url,
            ];
        }
    }

    $visibleSwatches = array_slice($swatches, 0, 5);
    $extraCount = max(0, count($swatches) - 5);
@endphp

@if($visibleSwatches !== [])
    <div class="flex items-center flex-wrap gap-0.5" role="group" aria-label="الألوان المتاحة">
        @foreach($visibleSwatches as $swatch)
            <button type="button"
                    @click.prevent="selectColor({{ $swatch['id'] }}, @js($swatch['image']))"
                    @mouseenter="previewColor(@js($swatch['image']))"
                    @mouseleave="resetPreview()"
                    class="w-9 h-9 inline-flex items-center justify-center rounded-full transition-transform hover:scale-110 cursor-pointer shrink-0"
                    :class="selectedColorId === {{ $swatch['id'] }} ? 'ring-2 ring-primary-600' : ''"
                    title="{{ $swatch['name'] }}"
                    aria-label="لون {{ $swatch['name'] }}">
                <span class="w-4 h-4 rounded-full border border-black/15" style="background-color: {{ $swatch['hex'] }}"></span>
            </button>
        @endforeach

        @if($extraCount > 0)
            <span class="text-[10px] font-bold text-charcoal-muted tabular-nums ps-1">+{{ $extraCount }}</span>
        @endif
    </div>
@endif
