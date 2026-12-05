@props(['sizeGuide' => null])

@if($sizeGuide)
    @php
        $table = is_array($sizeGuide->table) ? $sizeGuide->table : [];
        $headers = is_array($table['headers'] ?? null) ? $table['headers'] : [];
        $rows = is_array($table['rows'] ?? null) ? $table['rows'] : [];
    @endphp

    <div x-show="sizeGuideOpen"
         x-cloak
         @keydown.escape.window="sizeGuideOpen = false"
         class="fixed inset-0 z-50 flex items-center justify-center p-4"
         role="dialog"
         aria-modal="true"
         aria-labelledby="sizeGuideTitle"
         dir="rtl">

        <div @click="sizeGuideOpen = false"
             class="fixed inset-0 bg-charcoal-heading/60 backdrop-blur-sm"></div>

        <div class="relative w-full max-w-2xl max-h-[calc(100dvh-2rem)] bg-white border border-surface-border rounded-2xl shadow-xl overflow-hidden flex flex-col z-10">
            <div class="flex items-center justify-between px-5 py-4 bg-canvas-base border-b border-surface-border">
                <div>
                    <span class="text-[11px] font-bold text-primary-600">القياسات الإرشادية</span>
                    <h3 id="sizeGuideTitle" class="text-base font-bold text-charcoal-heading">{{ $sizeGuide->name }}</h3>
                </div>

                <button type="button"
                        @click="sizeGuideOpen = false"
                        class="w-9 h-9 rounded-xl border border-surface-border bg-white text-charcoal-heading hover:bg-canvas-subtle flex items-center justify-center cursor-pointer"
                        aria-label="إغلاق دليل المقاسات">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <div class="p-5 overflow-y-auto space-y-4">
                @if($headers !== [] && $rows !== [])
                    <div class="overflow-x-auto border border-surface-border rounded-xl">
                        <table class="w-full text-start text-xs">
                            <thead class="bg-canvas-base text-charcoal-heading border-b border-surface-border">
                                <tr>
                                    @foreach($headers as $header)
                                        <th class="py-3 px-4 text-start font-bold whitespace-nowrap">{{ $header }}</th>
                                    @endforeach
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-surface-border/70">
                                @foreach($rows as $row)
                                    @if(is_array($row))
                                        <tr class="hover:bg-canvas-subtle/40">
                                            @foreach($row as $colIndex => $cell)
                                                <td class="py-3 px-4 tabular-nums {{ $colIndex === 0 ? 'font-bold text-charcoal-heading bg-canvas-subtle/30' : 'text-charcoal' }}">
                                                    {{ $cell }}
                                                </td>
                                            @endforeach
                                        </tr>
                                    @endif
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                @endif

                @if($sizeGuide->notes)
                    <div class="p-3.5 rounded-xl bg-accent-50 border border-accent-200 text-xs text-charcoal leading-relaxed">
                        {{ $sizeGuide->notes }}
                    </div>
                @endif
            </div>
        </div>
    </div>
@endif
