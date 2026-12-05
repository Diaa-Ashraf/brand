<?php

declare(strict_types=1);

namespace App\Services\Storefront;

use App\Models\Review;
use Illuminate\Support\Facades\DB;

class ReviewService
{
    /**
     * Create or update a user's product review with fit feedback inside a transaction.
     *
     * @param  array<string, mixed>  $data
     * @return array{review: Review, updated: bool, message: string}
     */
    public function submitReview(int $userId, array $data): array
    {
        return DB::transaction(static function () use ($userId, $data): array {
            $productId = (int) $data['product_id'];
            $payload = [
                'rating' => (float) $data['rating'],
                'fit_feedback' => isset($data['fit_feedback']) && $data['fit_feedback'] !== ''
                    ? (string) $data['fit_feedback']
                    : null,
                'comment' => isset($data['comment']) && trim((string) $data['comment']) !== ''
                    ? trim((string) $data['comment'])
                    : null,
                'approved' => true,
            ];

            $existing = Review::query()
                ->where('product_id', $productId)
                ->where('user_id', $userId)
                ->first();

            if ($existing !== null) {
                $existing->update($payload);

                return [
                    'review' => $existing->fresh(),
                    'updated' => true,
                    'message' => 'تم تحديث تقييمك للمنتج بنجاح.',
                ];
            }

            $review = Review::create(array_merge($payload, [
                'product_id' => $productId,
                'user_id' => $userId,
            ]));

            return [
                'review' => $review,
                'updated' => false,
                'message' => 'شكراً لك! تم إضافة تقييمك بنجاح.',
            ];
        });
    }
}
