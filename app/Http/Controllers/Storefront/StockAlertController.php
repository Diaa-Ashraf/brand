<?php

declare(strict_types=1);

namespace App\Http\Controllers\Storefront;

use App\Http\Controllers\Controller;
use App\Http\Requests\Storefront\StoreStockAlertRequest;
use App\Services\Storefront\StockAlertService;
use Illuminate\Http\JsonResponse;

class StockAlertController extends Controller
{
    public function __construct(
        private readonly StockAlertService $stockAlertService
    ) {}

    public function store(StoreStockAlertRequest $request): JsonResponse
    {
        $rawUserId = auth()->id();
        $userId = $rawUserId !== null ? (int) $rawUserId : null;

        $alert = $this->stockAlertService->subscribe($request->validated(), $userId);

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل بريدك بنجاح، وسنبلغك فور توفر هذا المقاس.',
            'alert_id' => $alert->id,
        ], 201);
    }
}
