<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'product_id',
        'variant_id',
        'color_name',
        'size_name',
        'variant_sku',
        'price',
        'total_price',
        'quantity',
        'portion_type',
        'portion_label',
        'custom_amount',
        'notes',
    ];

    protected $casts = [
        'order_id' => 'integer',
        'product_id' => 'integer',
        'variant_id' => 'integer',
        'price' => 'decimal:2',
        'total_price' => 'decimal:2',
        'custom_amount' => 'decimal:2',
        'quantity' => 'integer',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class, 'variant_id');
    }

    public function getVariantLabelAttribute(): ?string
    {
        $color = array_key_exists('color_name', $this->attributes) ? $this->attributes['color_name'] : null;
        $size = array_key_exists('size_name', $this->attributes) ? $this->attributes['size_name'] : null;
        $parts = array_filter([$color, $size], static fn (?string $v): bool => $v !== null && $v !== '');

        if ($parts !== []) {
            return implode(' / ', $parts);
        }

        if (array_key_exists('variant_sku', $this->attributes) && $this->attributes['variant_sku']) {
            return (string) $this->attributes['variant_sku'];
        }

        return array_key_exists('portion_label', $this->attributes) && $this->attributes['portion_label']
            ? (string) $this->attributes['portion_label']
            : null;
    }
}
