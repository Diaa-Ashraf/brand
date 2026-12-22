<?php

declare(strict_types=1);

namespace App\Services\Admin;

use App\Models\Branch;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;

class SearchService
{
    /**
     * Search across products, orders, customers, branches, and categories.
     *
     * @return array{
     *     products: \Illuminate\Support\Collection,
     *     orders: \Illuminate\Support\Collection,
     *     customers: \Illuminate\Support\Collection,
     *     branches: \Illuminate\Support\Collection,
     *     categories: \Illuminate\Support\Collection
     * }
     */
    public function search(string $query): array
    {
        $term = trim($query);
        if ($term === '') {
            return [
                'products' => collect(),
                'orders' => collect(),
                'customers' => collect(),
                'branches' => collect(),
                'categories' => collect(),
            ];
        }

        $like = '%'.$term.'%';

        return [
            'products' => Product::select(['id', 'name', 'sku', 'price', 'discount_price', 'is_available'])
                ->where(function ($q) use ($like) {
                    $q->where('name', 'like', $like)->orWhere('sku', 'like', $like);
                })
                ->latest('id')
                ->limit(10)
                ->get(),
            'orders' => Order::select(['id', 'public_order_id', 'customer_name', 'phone', 'total_price', 'status', 'created_at'])
                ->where(function ($q) use ($like) {
                    $q->where('public_order_id', 'like', $like)
                        ->orWhere('customer_name', 'like', $like)
                        ->orWhere('phone', 'like', $like);
                })
                ->latest('id')
                ->limit(10)
                ->get(),
            'customers' => User::select(['id', 'name', 'email', 'phone'])
                ->where(function ($q) use ($like) {
                    $q->where('name', 'like', $like)
                        ->orWhere('email', 'like', $like)
                        ->orWhere('phone', 'like', $like);
                })
                ->latest('id')
                ->limit(10)
                ->get(),
            'branches' => Branch::select(['id', 'name', 'address', 'phone', 'is_active'])
                ->where(function ($q) use ($like) {
                    $q->where('name', 'like', $like)->orWhere('address', 'like', $like);
                })
                ->limit(10)
                ->get(),
            'categories' => Category::select(['id', 'name', 'is_active'])
                ->where('name', 'like', $like)
                ->limit(10)
                ->get(),
        ];
    }
}
