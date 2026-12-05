<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Attribute;

use App\Enums\Product\SizeType;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Attribute\StoreSizeRequest;
use App\Http\Requests\Admin\Attribute\UpdateSizeRequest;
use App\Services\Admin\Attribute\AttributeService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SizeController extends Controller
{
    public function __construct(
        private readonly AttributeService $attributeService
    ) {}

    public function index(Request $request): View
    {
        $type = $request->string('type')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $sizes = $this->attributeService->paginateSizes(25, $page, $type);
        $sizeTypes = SizeType::cases();

        return view('admin.attributes.sizes.index', compact('sizes', 'sizeTypes', 'type'));
    }

    public function create(): View
    {
        $sizeTypes = SizeType::cases();

        return view('admin.attributes.sizes.create', compact('sizeTypes'));
    }

    public function store(StoreSizeRequest $request): RedirectResponse
    {
        $this->attributeService->createSize($request->validated());

        return redirect()
            ->route('admin.sizes.index')
            ->with('success', 'تم إضافة المقاس بنجاح.');
    }

    public function edit(int $id): View
    {
        $size = $this->attributeService->findSize($id);
        $sizeTypes = SizeType::cases();

        return view('admin.attributes.sizes.edit', compact('size', 'sizeTypes'));
    }

    public function update(UpdateSizeRequest $request, int $id): RedirectResponse
    {
        $size = $this->attributeService->findSize($id);
        $this->attributeService->updateSize($size, $request->validated());

        return redirect()
            ->route('admin.sizes.index')
            ->with('success', 'تم تحديث المقاس بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $size = $this->attributeService->findSize($id);
        $this->attributeService->deleteSize($size);

        return redirect()
            ->route('admin.sizes.index')
            ->with('success', 'تم حذف المقاس بنجاح.');
    }
}
