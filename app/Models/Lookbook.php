<?php

declare(strict_types=1);

namespace App\Models;

use App\Traits\HasImageUrl;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Lookbook extends Model
{
    use HasFactory, HasImageUrl, SoftDeletes;

    protected string $imageFolder = 'lookbooks';

    protected $fillable = [
        'collection_id',
        'title',
        'slug',
        'subtitle',
        'description',
        'image',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'collection_id' => 'integer',
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];

    protected $appends = ['image_url'];

    public function collection(): BelongsTo
    {
        return $this->belongsTo(Collection::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(LookbookItem::class)->orderBy('sort_order', 'asc')->orderBy('id', 'asc');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order', 'asc')->orderBy('id', 'desc');
    }
}
