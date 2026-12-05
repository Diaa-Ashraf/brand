<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Order\ReturnStatus;
use App\Enums\Order\ReturnType;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ReturnRequest extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'request_number',
        'order_id',
        'user_id',
        'type',
        'status',
        'reason',
        'admin_notes',
        'refund_amount',
        'stock_restored',
        'processed_at',
    ];

    protected $casts = [
        'order_id' => 'integer',
        'user_id' => 'integer',
        'type' => ReturnType::class,
        'status' => ReturnStatus::class,
        'refund_amount' => 'decimal:2',
        'stock_restored' => 'boolean',
        'processed_at' => 'datetime',
    ];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(ReturnRequestItem::class);
    }
}
