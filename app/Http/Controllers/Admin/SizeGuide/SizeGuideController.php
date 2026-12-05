<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\SizeGuide;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SizeGuide\StoreSizeGuideRequest;
use App\Http\Requests\Admin\SizeGuide\UpdateSizeGuideRequest;
use App\Services\Admin\SizeGuide\SizeGuideService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SizeGuideController extends Controller
{
    public function __construct(
        private readonly SizeGuideService $sizeGuideService
    ) {}

    public function index(Request $request): View
    {
        $search = $request->string('search')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $sizeGuides = $this->sizeGuideService->paginate(15, $page, $search);

        return view('admin.size-guides.index', compact('sizeGuides', 'search'));
    }

    public function create(): View
    {
        return view('admin.size-guides.create');
    }

    public function store(StoreSizeGuideRequest $request): RedirectResponse
    {
        $this->sizeGuideService->create($request->validated());

        return redirect()
            ->route('admin.size-guides.index')
            ->with('success', 'تم إضافة دليل المقاسات بنجاح.');
    }

    public function edit(int $id): View
    {
        $sizeGuide = $this->sizeGuideService->find($id);

        return view('admin.size-guides.edit', compact('sizeGuide'));
    }

    public function update(UpdateSizeGuideRequest $request, int $id): RedirectResponse
    {
        $sizeGuide = $this->sizeGuideService->find($id);
        $this->sizeGuideService->update($sizeGuide, $request->validated());

        return redirect()
            ->route('admin.size-guides.index')
            ->with('success', 'تم تحديث دليل المقاسات بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $sizeGuide = $this->sizeGuideService->find($id);
        $this->sizeGuideService->delete($sizeGuide);

        return redirect()
            ->route('admin.size-guides.index')
            ->with('success', 'تم حذف دليل المقاسات بنجاح.');
    }
}
