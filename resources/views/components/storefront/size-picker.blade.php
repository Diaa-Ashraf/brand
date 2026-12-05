@props(['sizeGuide' => null])

<div x-show="sizesForSelectedColor().length > 0" class="space-y-3">
    <div class="flex items-center justify-between gap-3">
        <span class="text-xs font-bold text-charcoal-heading">
            المقاس المختار:
            <span class="text-primary-700"
                  x-text="(sizesForSelectedColor().find((s) => s.id === selectedSizeId)?.name) || 'اختر المقاس'"></span>
        </span>

        @if($sizeGuide)
            <button type="button"
                    @click="sizeGuideOpen = true"
                    class="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-bold text-primary-700 hover:text-primary-800 underline underline-offset-4 cursor-pointer">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7h18M3 12h12m-12 5h18"/>
                </svg>
                <span>دليل المقاسات</span>
            </button>
        @endif
    </div>

    <div class="flex flex-wrap gap-2" role="radiogroup" aria-label="اختر المقاس">
        <template x-for="size in sizesForSelectedColor()" :key="size.id">
            <button type="button"
                    @click="selectSize(size.id)"
                    :disabled="size.stock_quantity < 1"
                    class="min-w-[48px] min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                    :class="selectedSizeId === size.id
                        ? 'bg-charcoal-heading text-white border-charcoal-heading shadow-sm'
                        : (size.stock_quantity > 0
                            ? 'bg-white text-charcoal-heading border-surface-border hover:border-primary-600'
                            : 'bg-canvas-subtle text-charcoal-light border-surface-border line-through')"
                    x-text="size.name"></button>
        </template>
    </div>
</div>
