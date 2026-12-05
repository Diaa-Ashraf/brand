<?php

declare(strict_types=1);

namespace App\Jobs\Product;

use App\Mail\VariantBackInStockMail;
use App\Models\ProductVariant;
use App\Models\StockAlert;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUniqueUntilProcessing;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class NotifyBackInStock implements ShouldBeUniqueUntilProcessing, ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    /**
     * @var list<int>
     */
    public array $backoff = [10, 60, 180];

    public int $timeout = 60;

    public function __construct(
        public readonly int $variantId
    ) {}

    public function uniqueId(): string
    {
        return "stock-alert-v{$this->variantId}";
    }

    public function handle(): void
    {
        $variant = ProductVariant::select([
            'id',
            'product_id',
            'color_id',
            'size_id',
            'sku',
            'price',
            'stock_quantity',
            'is_active',
        ])
            ->with([
                'product' => static fn ($q) => $q
                    ->select(['id', 'name', 'slug', 'price', 'discount_price', 'is_active'])
                    ->with(['deals' => static fn ($dq) => $dq->select(['id', 'product_id', 'deal_price', 'starts_at', 'ends_at', 'is_active'])->active()]),
                'color:id,name',
                'size:id,name',
            ])
            ->active()
            ->find($this->variantId);

        if (! $variant || (int) $variant->stock_quantity < 1 || ! $variant->product || ! $variant->product->is_active) {
            return;
        }

        $lastException = null;

        StockAlert::select(['id', 'product_id', 'variant_id', 'email', 'notified_at'])
            ->pending()
            ->where(static function ($q) use ($variant): void {
                $q->where('variant_id', $variant->id)
                    ->orWhere(static function ($sub) use ($variant): void {
                        $sub->where('product_id', $variant->product_id)
                            ->whereNull('variant_id');
                    });
            })
            ->chunkById(50, static function ($alerts) use ($variant, &$lastException): void {
                foreach ($alerts as $alert) {
                    try {
                        Mail::to($alert->email)->send(new VariantBackInStockMail($variant));
                        $alert->update(['notified_at' => now()]);
                    } catch (Throwable $e) {
                        $lastException = $e;
                        Log::warning('NotifyBackInStock mail failed', [
                            'alert_id' => $alert->id,
                            'variant_id' => $variant->id,
                            'error' => $e->getMessage(),
                        ]);
                    }
                }
            });

        if ($lastException instanceof Throwable) {
            throw $lastException;
        }
    }

    public function failed(Throwable $exception): void
    {
        Log::error('NotifyBackInStock job failed permanently', [
            'variant_id' => $this->variantId,
            'error' => $exception->getMessage(),
        ]);
    }
}
