<?php

declare(strict_types=1);

namespace App\Http\Requests;

class UpdateProductRequest extends StoreProductRequest
{
    protected function prepareForValidation(): void
    {
        parent::prepareForValidation();

        if (! $this->has('is_active')) {
            $this->merge(['is_active' => false]);
        }
    }

    protected function productIdForVariantValidation(): ?int
    {
        $routeValue = $this->route('product') ?? $this->route('id');

        return is_numeric($routeValue) ? (int) $routeValue : null;
    }
}
