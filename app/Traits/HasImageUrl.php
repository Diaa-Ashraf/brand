<?php

declare(strict_types=1);

namespace App\Traits;

use App\Helpers\StorageHelper;

trait HasImageUrl
{
    public function getImageUrlAttribute(): ?string
    {
        $column = $this->imageColumnName();

        if (! array_key_exists($column, $this->attributes)) {
            return $this->defaultImageFallback();
        }

        $path = $this->attributes[$column] ?? null;

        return StorageHelper::url(
            is_string($path) ? $path : null,
            $this->imageDirectory(),
            $this->defaultImageFallback()
        );
    }

    protected function imageColumnName(): string
    {
        return property_exists($this, 'imageColumn') ? (string) $this->imageColumn : 'image';
    }

    protected function imageDirectory(): string
    {
        return property_exists($this, 'imageFolder') ? (string) $this->imageFolder : $this->getTable();
    }

    protected function defaultImageFallback(): ?string
    {
        return property_exists($this, 'defaultImage') && $this->defaultImage
            ? asset((string) $this->defaultImage)
            : null;
    }
}
