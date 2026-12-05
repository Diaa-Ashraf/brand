<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Collection;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Collection\StoreCollectionRequest;
use App\Http\Requests\Admin\Collection\UpdateCollectionRequest;
use App\Services\Admin\Collection\CollectionService;
use App\Services\Admin\Section\SectionService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CollectionController extends Controller
{
    public function __construct(
        private readonly CollectionService $collectionService,
        private readonly SectionService $sectionService
    ) {}

    public function index(Request $request): View
    {
        $search = $this->scalarQuery($request, 'search');
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $collections = $this->rebindPaginator($this->collectionService->paginate(15, $page, $search), $request);

        return view('admin.collections.index', compact('collections', 'search'));
    }

    public function create(): View
    {
        $sections = $this->sectionService->listActive();
        $products = $this->collectionService->listSelectableProducts();

        return view('admin.collections.create', compact('sections', 'products'));
    }

    public function store(StoreCollectionRequest $request): RedirectResponse
    {
        $this->collectionService->create($request->validated(), $request->file('image'));

        return redirect()
            ->route('admin.collections.index')
            ->with('success', 'تم إضافة المجموعة بنجاح.');
    }

    public function edit(int $id): View
    {
        $collection = $this->collectionService->find($id);
        $sections = $this->sectionService->listActive();
        $products = $this->collectionService->listSelectableProducts();

        return view('admin.collections.edit', compact('collection', 'sections', 'products'));
    }

    public function update(UpdateCollectionRequest $request, int $id): RedirectResponse
    {
        $collection = $this->collectionService->find($id);
        $this->collectionService->update($collection, $request->validated(), $request->file('image'));

        return redirect()
            ->route('admin.collections.index')
            ->with('success', 'تم تحديث بيانات المجموعة بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $collection = $this->collectionService->find($id);
        $this->collectionService->delete($collection);

        return redirect()
            ->route('admin.collections.index')
            ->with('success', 'تم حذف المجموعة بنجاح.');
    }
}
