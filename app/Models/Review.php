<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Product\FitFeedback;
use App\Traits\FlushesModuleCache;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Review extends Model
{
    use FlushesModuleCache, HasFactory;

    protected $fillable = [
        'product_id',
        'user_id',
        'rating',
        'fit_feedback',
        'comment',
        'approved',
    ];

    protected $casts = [
        'rating' => 'decimal:1',
        'approved' => 'boolean',
    ];

    /**
     * @return list<string>
     */
    public static function relatedCacheModules(): array
    {
        return ['catalog'];
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeApproved(Builder $query): Builder
    {
        return $query->where('approved', true);
    }

    public function getFitFeedbackLabelAttribute(): ?string
    {
        if (! array_key_exists('fit_feedback', $this->attributes) || ! $this->attributes['fit_feedback']) {
            return null;
        }

        return FitFeedback::tryFrom((string) $this->attributes['fit_feedback'])?->label();
    }
}
