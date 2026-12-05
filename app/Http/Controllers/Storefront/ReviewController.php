<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Storefront\StoreReviewRequest;
use App\Services\Storefront\ReviewService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

class ReviewController extends Controller
{
    public function __construct(
        private readonly ReviewService $reviewService
    ) {}

    /**
     * Store or update a product review with optional fit feedback.
     */
    public function store(StoreReviewRequest $request): JsonResponse|RedirectResponse
    {
        $result = $this->reviewService->submitReview((int) auth()->id(), $request->validated());

        if ($request->expectsJson() || $request->ajax()) {
            return response()->json([
                'success' => true,
                'message' => $result['message'],
            ]);
        }

        return back()->with('success', $result['message']);
    }
}
