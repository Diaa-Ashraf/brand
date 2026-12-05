<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\ProductVariant;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class VariantBackInStockMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly ProductVariant $variant
    ) {}

    public function envelope(): Envelope
    {
        $productName = $this->variant->product?->name ?? 'المنتج';

        return new Envelope(
            subject: "عاد للمخزون: {$productName} | ".settings('site_name', 'حورس للأزياء'),
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.products.back_in_stock',
            with: [
                'variant' => $this->variant,
                'product' => $this->variant->product,
            ],
        );
    }
}
