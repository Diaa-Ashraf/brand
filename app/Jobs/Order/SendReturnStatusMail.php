<?php

declare(strict_types=1);

namespace App\Jobs\Order;

use App\Mail\ReturnStatusChangedMail;
use App\Models\ReturnRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class SendReturnStatusMail implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;

    /**
     * @var list<int>
     */
    public array $backoff = [10, 60, 180];

    public int $timeout = 60;

    public function __construct(
        public readonly int $returnRequestId
    ) {}

    public function handle(): void
    {
        $returnRequest = ReturnRequest::select([
            'id',
            'request_number',
            'order_id',
            'user_id',
            'type',
            'status',
            'admin_notes',
            'refund_amount',
        ])
            ->with([
                'user:id,name,email',
                'order:id,public_order_id,order_number',
            ])
            ->find($this->returnRequestId);

        if (! $returnRequest || ! $returnRequest->user?->email) {
            return;
        }

        Mail::to($returnRequest->user->email)->send(new ReturnStatusChangedMail($returnRequest));
    }

    public function failed(Throwable $exception): void
    {
        Log::error('SendReturnStatusMail job failed permanently', [
            'return_request_id' => $this->returnRequestId,
            'error' => $exception->getMessage(),
        ]);
    }
}
