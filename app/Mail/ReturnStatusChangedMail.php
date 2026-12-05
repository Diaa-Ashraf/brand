<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\ReturnRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ReturnStatusChangedMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly ReturnRequest $returnRequest
    ) {}

    public function envelope(): Envelope
    {
        $statusLabel = $this->returnRequest->status->label();

        return new Envelope(
            subject: "تحديث طلب {$this->returnRequest->type->label()} #{$this->returnRequest->request_number} - {$statusLabel}",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.return_status_changed',
            with: [
                'returnRequest' => $this->returnRequest,
            ],
        );
    }
}
