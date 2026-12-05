<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProductVariant extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'product_id',
        'color_id',
        'size_id',
        'sku',
        'barcode',
        'price',
        'stock_quantity',
        'is_active',
    ];

    protected $casts = [
        'product_id' => 'integer',
        'color_id' => 'integer',
        'size_id' => 'integer',
        'price' => 'decimal:2',
        'stock_quantity' => 'integer',
        'is_active' => 'boolean',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function color(): BelongsTo
    {
        return $this->belongsTo(Color::class);
    }

    public function size(): BelongsTo
    {
        return $this->belongsTo(Size::class);
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeInStock(Builder $query): Builder
    {
        return $query->where('is_active', true)->where('stock_quantity', '>', 0);
    }

    public function getEffectivePriceAttribute(): float
    {
        $overridePrice = array_key_exists('price', $this->attributes)
            ? $this->attributes['price']
            : null;

        if ($overridePrice !== null && (float) $overridePrice > 0) {
            return (float) $overridePrice;
        }

        if ($this->relationLoaded('product') && $this->product !== null) {
            return (float) $this->product->final_price;
        }

        return 0.0;
    }

    public function getDisplayNameAttribute(): string
    {
        $parts = [];

        if ($this->relationLoaded('color') && $this->color !== null) {
            $parts[] = $this->color->name;
        }

        if ($this->relationLoaded('size') && $this->size !== null) {
            $parts[] = $this->size->name;
        }

        if ($parts !== []) {
            return implode(' / ', $parts);
        }

        return array_key_exists('sku', $this->attributes)
            ? (string) ($this->attributes['sku'] ?? '')
            : '';
    }
}
