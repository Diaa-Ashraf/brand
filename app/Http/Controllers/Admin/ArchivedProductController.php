<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Support\CacheVersion;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;

class ArchivedProductController extends Controller
{
    public function restore(int $id): RedirectResponse
    {
        $product = Product::onlyTrashed()->findOrFail($id);
        $product->restore();

        CacheVersion::bump('products');
        CacheVersion::bump('catalog');

        return redirect()->back()->with('success', 'تم استرجاع المنتج من الأرشيف بنجاح.');
    }

    public function forceDestroy(int $id): RedirectResponse
    {
        $product = Product::onlyTrashed()->findOrFail($id);

        DB::transaction(function () use ($product): void {
            DB::table('product_variants')->where('product_id', $product->id)->delete();
            DB::table('wishlists')->where('product_id', $product->id)->delete();
            DB::table('reviews')->where('product_id', $product->id)->delete();
            DB::table('order_items')->where('product_id', $product->id)->update(['product_id' => null]);
            $product->forceDelete();
        });

        CacheVersion::bump('products');
        CacheVersion::bump('catalog');

        return redirect()->back()->with('success', 'تم حذف المنتج نهائياً.');
    }
}
