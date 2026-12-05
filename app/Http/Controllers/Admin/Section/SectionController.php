<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Section;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Section\StoreSectionRequest;
use App\Http\Requests\Admin\Section\UpdateSectionRequest;
use App\Services\Admin\Section\SectionService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SectionController extends Controller
{
    public function __construct(
        private readonly SectionService $sectionService
    ) {}

    public function index(Request $request): View
    {
        $search = $request->string('search')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $sections = $this->sectionService->paginate(15, $page, $search);

        return view('admin.sections.index', compact('sections', 'search'));
    }

    public function create(): View
    {
        return view('admin.sections.create');
    }

    public function store(StoreSectionRequest $request): RedirectResponse
    {
        $this->sectionService->create(
            $request->validated(),
            $request->file('image')
        );

        return redirect()
            ->route('admin.sections.index')
            ->with('success', 'تم إضافة القسم الرئيسي بنجاح.');
    }

    public function edit(int $id): View
    {
        $section = $this->sectionService->find($id);

        return view('admin.sections.edit', compact('section'));
    }

    public function update(UpdateSectionRequest $request, int $id): RedirectResponse
    {
        $section = $this->sectionService->find($id);

        $this->sectionService->update(
            $section,
            $request->validated(),
            $request->file('image')
        );

        return redirect()
            ->route('admin.sections.index')
            ->with('success', 'تم تحديث بيانات القسم بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $section = $this->sectionService->find($id);
        $this->sectionService->delete($section);

        return redirect()
            ->route('admin.sections.index')
            ->with('success', 'تم حذف القسم الرئيسي بنجاح.');
    }
}
