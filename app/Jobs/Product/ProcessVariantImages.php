<?php

declare(strict_types=1);

namespace App\Jobs\Product;

use App\Helpers\StorageHelper;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Http\UploadedFile;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Throwable;

class ProcessVariantImages implements ShouldQueue
{
    use Dispatchable;
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    public int $tries = 3;

    /** @var list<int> */
    public array $backoff = [10, 60, 180];

    public int $timeout = 60;

    /**
     * @param  list<string>  $tempPaths
     */
    public function __construct(
        private readonly int $productId,
        private readonly ?int $colorId,
        private readonly array $tempPaths,
        private readonly bool $markFirstPrimary = false,
    ) {}

    public function handle(): void
    {
        $tempDisk = Storage::disk('local');

        if (! Product::query()->whereKey($this->productId)->exists()) {
            $this->cleanupTempFiles();

            return;
        }

        $nextSortOrder = (int) ProductImage::query()
            ->where('product_id', $this->productId)
            ->max('sort_order') + 1;

        $hasExistingPrimary = ProductImage::query()
            ->where('product_id', $this->productId)
            ->where('is_primary', true)
            ->exists();

        foreach ($this->tempPaths as $index => $tempPath) {
            if (! $tempDisk->exists($tempPath)) {
                continue;
            }

            $fullPath = $tempDisk->path($tempPath);
            $uploadedFile = new UploadedFile(
                $fullPath,
                basename($tempPath),
                @mime_content_type($fullPath) ?: 'image/jpeg',
                null,
                true
            );

            $storedPath = StorageHelper::upload($uploadedFile, 'products');

            $isPrimary = $this->markFirstPrimary && ! $hasExistingPrimary && $index === 0;
            if ($isPrimary) {
                $hasExistingPrimary = true;
            }

            ProductImage::create([
                'product_id' => $this->productId,
                'color_id' => $this->colorId,
                'image' => $storedPath,
                'sort_order' => $nextSortOrder + $index,
                'is_primary' => $isPrimary,
            ]);

            $tempDisk->delete($tempPath);
        }
    }

    public function failed(Throwable $exception): void
    {
        $this->cleanupTempFiles();

        Log::error('ProcessVariantImages job failed', [
            'product_id' => $this->productId,
            'color_id' => $this->colorId,
            'paths_count' => count($this->tempPaths),
            'error' => $exception->getMessage(),
        ]);
    }

    private function cleanupTempFiles(): void
    {
        $tempDisk = Storage::disk('local');

        foreach ($this->tempPaths as $tempPath) {
            if ($tempDisk->exists($tempPath)) {
                $tempDisk->delete($tempPath);
            }
        }
    }
}
