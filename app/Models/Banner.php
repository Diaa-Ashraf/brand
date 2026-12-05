<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Banner extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'image',
        'url',
        'position',
        'status',
    ];

    // Helper to get image URL
    public function getImageUrlAttribute(): ?string
    {
        if (! array_key_exists('image', $this->attributes) || ! $this->attributes['image']) {
            return null;
        }

        $image = (string) $this->attributes['image'];

        if (str_starts_with($image, 'http://') || str_starts_with($image, 'https://')) {
            return $image;
        }

        if (is_file(public_path($image))) {
            return asset($image);
        }

        if (Storage::disk('public')->exists("banners/{$image}")) {
            return Storage::disk('public')->url("banners/{$image}");
        }

        if (Storage::disk('public')->exists($image)) {
            return Storage::disk('public')->url($image);
        }

        return asset('storage/banners/'.$image);
    }
}
