<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Support\CacheVersion;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ReviewController extends Controller
{
    public function index(Request $request): View
    {
        $q = trim((string) $request->input('q', ''));

        $reviews = Review::with(['product:id,name,slug', 'user:id,name,email'])
            ->when($q !== '', function ($query) use ($q): void {
                $like = '%'.$q.'%';
                $query->where('comment', 'like', $like)
                    ->orWhereHas('product', fn ($pq) => $pq->where('name', 'like', $like))
                    ->orWhereHas('user', fn ($uq) => $uq->where('name', 'like', $like));
            })
            ->latest('id')
            ->paginate(20)
            ->withQueryString();

        return view('admin.reviews.index', compact('reviews', 'q'));
    }

    public function destroy(Review $review): RedirectResponse
    {
        $review->delete();
        CacheVersion::bump('products');
        CacheVersion::bump('catalog');

        return redirect()->back()->with('success', 'تم حذف التقييم بنجاح.');
    }
}
