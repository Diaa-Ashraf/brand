<?php

declare(strict_types=1);

namespace App\Observers\Order;

use App\Models\ReturnRequest;
use App\Support\CacheVersion;

class ReturnRequestObserver
{
    public function saved(ReturnRequest $returnRequest): void
    {
        CacheVersion::bump('return_requests');
    }

    public function deleted(ReturnRequest $returnRequest): void
    {
        CacheVersion::bump('return_requests');
    }

    public function restored(ReturnRequest $returnRequest): void
    {
        CacheVersion::bump('return_requests');
    }
}
