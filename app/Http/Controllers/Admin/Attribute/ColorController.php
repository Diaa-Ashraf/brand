<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Attribute;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Attribute\StoreColorRequest;
use App\Http\Requests\Admin\Attribute\UpdateColorRequest;
use App\Services\Admin\Attribute\AttributeService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ColorController extends Controller
{
    public function __construct(
        private readonly AttributeService $attributeService
    ) {}

    public function index(Request $request): View
    {
        $search = $request->string('search')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $colors = $this->attributeService->paginateColors(20, $page, $search);

        return view('admin.attributes.colors.index', compact('colors', 'search'));
    }

    public function create(): View
    {
        return view('admin.attributes.colors.create');
    }

    public function store(StoreColorRequest $request): RedirectResponse
    {
        $this->attributeService->createColor($request->validated());

        return redirect()
            ->route('admin.colors.index')
            ->with('success', 'تم إضافة اللون بنجاح.');
    }

    public function edit(int $id): View
    {
        $color = $this->attributeService->findColor($id);

        return view('admin.attributes.colors.edit', compact('color'));
    }

    public function update(UpdateColorRequest $request, int $id): RedirectResponse
    {
        $color = $this->attributeService->findColor($id);
        $this->attributeService->updateColor($color, $request->validated());

        return redirect()
            ->route('admin.colors.index')
            ->with('success', 'تم تحديث اللون بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $color = $this->attributeService->findColor($id);
        $this->attributeService->deleteColor($color);

        return redirect()
            ->route('admin.colors.index')
            ->with('success', 'تم حذف اللون بنجاح.');
    }
}
