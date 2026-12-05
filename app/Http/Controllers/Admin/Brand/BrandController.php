<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin\Brand;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\Brand\StoreBrandRequest;
use App\Http\Requests\Admin\Brand\UpdateBrandRequest;
use App\Services\Admin\Brand\BrandService;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    public function __construct(
        private readonly BrandService $brandService
    ) {}

    public function index(Request $request): View
    {
        $search = $request->string('search')->toString();
        $page = max(1, (int) $request->query('page', 1));
        $brands = $this->brandService->paginate(15, $page, $search);

        return view('admin.brands.index', compact('brands', 'search'));
    }

    public function create(): View
    {
        return view('admin.brands.create');
    }

    public function store(StoreBrandRequest $request): RedirectResponse
    {
        $this->brandService->create(
            $request->validated(),
            $request->file('logo')
        );

        return redirect()
            ->route('admin.brands.index')
            ->with('success', 'تم إضافة العلامة التجارية بنجاح.');
    }

    public function edit(int $id): View
    {
        $brand = $this->brandService->find($id);

        return view('admin.brands.edit', compact('brand'));
    }

    public function update(UpdateBrandRequest $request, int $id): RedirectResponse
    {
        $brand = $this->brandService->find($id);

        $this->brandService->update(
            $brand,
            $request->validated(),
            $request->file('logo')
        );

        return redirect()
            ->route('admin.brands.index')
            ->with('success', 'تم تحديث العلامة التجارية بنجاح.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $brand = $this->brandService->find($id);
        $this->brandService->delete($brand);

        return redirect()
            ->route('admin.brands.index')
            ->with('success', 'تم حذف العلامة التجارية بنجاح.');
    }
}
