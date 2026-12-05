<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Services\Admin\Category\CategoryService;
use App\Services\Admin\Section\SectionService;
use App\Services\Admin\SizeGuide\SizeGuideService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class CategoryController extends Controller
{
    public function __construct(
        private readonly CategoryService $categoryService,
        private readonly SectionService $sectionService,
        private readonly SizeGuideService $sizeGuideService
    ) {
        $this->middleware(['permission:manage-categories'])->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
    }

    public function index(Request $request): View
    {
        $search = $request->string('search')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $categories = $this->categoryService->paginate(15, $page, $search);

        return view('admin.category.index', compact('categories', 'search'));
    }

    public function create(): View
    {
        $sections = $this->sectionService->listActive();
        $sizeGuides = $this->sizeGuideService->listActive();
        $parentCategories = $this->categoryService->listActive();

        return view('admin.category.create', compact('sections', 'sizeGuides', 'parentCategories'));
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $this->categoryService->create(
            $request->safe()->except('image'),
            $request->file('image')
        );

        return redirect()->route('admin.categories.index')->with('success', 'تم إنشاء التصنيف بنجاح.');
    }

    public function edit(int $id): View
    {
        $category = $this->categoryService->find($id);
        $sections = $this->sectionService->listActive();
        $sizeGuides = $this->sizeGuideService->listActive();
        $parentCategories = $this->categoryService->listActive($category->id);

        return view('admin.category.edit', compact('category', 'sections', 'sizeGuides', 'parentCategories'));
    }

    public function update(UpdateCategoryRequest $request, int $id): RedirectResponse
    {
        $category = $this->categoryService->find($id);

        $this->categoryService->update(
            $category,
            $request->safe()->except('image'),
            $request->file('image')
        );

        return redirect()->route('admin.categories.index')->with('success', 'تم تحديث التصنيف بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $category = $this->categoryService->find($id);
        $this->categoryService->delete($category);

        return redirect()->route('admin.categories.index')->with('success', 'تم حذف التصنيف بنجاح.');
    }
}
