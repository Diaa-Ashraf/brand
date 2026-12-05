<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Lookbook;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Lookbook\StoreLookbookRequest;
use App\Http\Requests\Admin\Lookbook\UpdateLookbookRequest;
use App\Services\Admin\Collection\CollectionService;
use App\Services\Admin\Lookbook\LookbookService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class LookbookController extends Controller
{
    public function __construct(
        private readonly LookbookService $lookbookService,
        private readonly CollectionService $collectionService
    ) {}

    public function index(Request $request): View
    {
        $search = $this->scalarQuery($request, 'search');
        $page = max(1, (int) $this->scalarQuery($request, 'page', '1'));
        $lookbooks = $this->rebindPaginator($this->lookbookService->paginate(15, $page, $search), $request);

        return view('admin.lookbooks.index', compact('lookbooks', 'search'));
    }

    public function create(): View
    {
        $collections = $this->collectionService->listActive();
        $products = $this->collectionService->listSelectableProducts();

        return view('admin.lookbooks.create', compact('collections', 'products'));
    }

    public function store(StoreLookbookRequest $request): RedirectResponse
    {
        $this->lookbookService->create($request->validated(), $request->file('image'));

        return redirect()
            ->route('admin.lookbooks.index')
            ->with('success', 'تم إضافة إطلالة اللوك بوك بنجاح.');
    }

    public function edit(int $id): View
    {
        $lookbook = $this->lookbookService->find($id);
        $collections = $this->collectionService->listActive();
        $products = $this->collectionService->listSelectableProducts();

        return view('admin.lookbooks.edit', compact('lookbook', 'collections', 'products'));
    }

    public function update(UpdateLookbookRequest $request, int $id): RedirectResponse
    {
        $lookbook = $this->lookbookService->find($id);
        $this->lookbookService->update($lookbook, $request->validated(), $request->file('image'));

        return redirect()
            ->route('admin.lookbooks.index')
            ->with('success', 'تم تحديث إطلالة اللوك بوك بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $lookbook = $this->lookbookService->find($id);
        $this->lookbookService->delete($lookbook);

        return redirect()
            ->route('admin.lookbooks.index')
            ->with('success', 'تم حذف الإطلالة بنجاح.');
    }
}
