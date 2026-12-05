<?php

declare(strict_types=1);

namespace App\Interfaces\Product;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface ProductCatalogRepositoryInterface
{
    /**
     * Filter active catalog products with full fashion attributes and versioned cache.
     *
     * @param  array<string, mixed>  $filters
     */
    public function filterCatalog(array $filters = [], int $perPage = 16, int $page = 1): LengthAwarePaginator;

    /**
     * Retrieve cached filter options (sections, categories, brands, colors, sizes, genders, fits, price range).
     *
     * @return array<string, mixed>
     */
    public function getFilterOptions(): array;

    /**
     * Retrieve paginated active categories for the categories listing page.
     */
    public function listCategoriesPage(int $perPage = 16, int $page = 1): LengthAwarePaginator;

    /**
     * Resolve an active category by ID or slug.
     */
    public function findActiveCategory(int|string $idOrSlug): Category;

    /**
     * Resolve an active product by ID or slug with variants, images, size guide, and approved reviews.
     */
    public function findActiveProduct(int|string $idOrSlug): Product;

    /**
     * Fetch related active products from the same category.
     */
    public function getRelatedProducts(Product $product, int $limit = 4): Collection;

    /**
     * Search active products for live autocomplete dropdowns.
     */
    public function autocompleteSearch(string $queryText, int $limit = 6): Collection;
}
