<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class Branch extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'address',
        'phone',
        'whatsapp',
        'working_hours',
        'lat',
        'lng',
        'image',
        'google_maps_url',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'working_hours' => 'array',
        'lat' => 'decimal:7',
        'lng' => 'decimal:7',
        'is_active' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): ?string
    {
        if (! array_key_exists('image', $this->attributes) || ! $this->attributes['image']) {
            return null;
        }

        $image = (string) $this->attributes['image'];

        if (Storage::disk('public')->exists($image)) {
            return Storage::disk('public')->url($image);
        }

        if (Storage::disk('public')->exists("branches/{$image}")) {
            return Storage::disk('public')->url("branches/{$image}");
        }

        return null;
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order', 'asc')->orderBy('id', 'asc');
    }

    public function jobApplications(): HasMany
    {
        return $this->hasMany(JobApplication::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }
}
