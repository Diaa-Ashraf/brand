<?php

declare(strict_types=1);

namespace App\Providers;

use App\Interfaces\Product\ProductCatalogRepositoryInterface;
use App\Repositories\Product\ProductCatalogRepository;
use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(
            ProductCatalogRepositoryInterface::class,
            ProductCatalogRepository::class
        );
    }

    public function boot(): void
    {
        //
    }
}
