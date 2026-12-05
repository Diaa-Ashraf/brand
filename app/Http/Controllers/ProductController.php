<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\Product\Fit;
use App\Enums\Product\Gender;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Services\Admin\Attribute\AttributeService;
use App\Services\Admin\Brand\BrandService;
use App\Services\Admin\Category\CategoryService;
use App\Services\Admin\Product\ProductService;
use App\Services\Admin\Section\SectionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ProductController extends Controller
{
    public function __construct(
        private readonly ProductService $productService,
        private readonly CategoryService $categoryService,
        private readonly SectionService $sectionService,
        private readonly BrandService $brandService,
        private readonly AttributeService $attributeService,
    ) {}

    public function index(Request $request): View
    {
        $filters = [
            'category_id' => $request->filled('category_id') ? (int) $request->input('category_id') : null,
            'section_id' => $request->filled('section_id') ? (int) $request->input('section_id') : null,
            'brand_id' => $request->filled('brand_id') ? (int) $request->input('brand_id') : null,
            'featured' => $request->filled('featured') ? $request->boolean('featured') : null,
            'search' => $request->filled('search') ? (string) $request->input('search') : null,
        ];

        $products = $this->productService->paginate($filters, (int) $request->integer('page', 1));
        $categories = $this->categoryService->listActive();
        $sections = $this->sectionService->listActive();
        $brands = $this->brandService->listActive();

        return view('admin.products.index', compact('products', 'categories', 'sections', 'brands'));
    }

    public function create(): View
    {
        return view('admin.products.create', $this->formLookups());
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $this->productService->create(
            $validated,
            $request->file('image'),
            is_array($validated['variants'] ?? null) ? $validated['variants'] : [],
            $request->file('color_images', [])
        );

        return redirect()->route('admin.products.index')->with('success', 'تمت إضافة المنتج والمتغيرات بنجاح.');
    }

    public function edit(int $id): View
    {
        $product = $this->productService->findForEdit($id);

        return view('admin.products.edit', array_merge(['product' => $product], $this->formLookups()));
    }

    public function update(UpdateProductRequest $request, int $id): RedirectResponse
    {
        $validated = $request->validated();

        $variants = ($validated['variants_submitted'] ?? false) || array_key_exists('variants', $validated)
            ? (is_array($validated['variants'] ?? null) ? $validated['variants'] : [])
            : null;

        $this->productService->update(
            $id,
            $validated,
            $request->file('image'),
            $variants,
            $request->file('color_images', []),
            array_map('intval', is_array($validated['delete_image_ids'] ?? null) ? $validated['delete_image_ids'] : [])
        );

        return redirect()->route('admin.products.index')->with('success', 'تم تحديث بيانات المنتج والمتغيرات بنجاح.');
    }

    public function toggleFeatured(int $id): RedirectResponse
    {
        $product = $this->productService->toggleFeatured($id);
        $message = $product->featured
            ? 'تم تمييز المنتج لعرضه في الصفحة الرئيسية.'
            : 'تم إلغاء تمييز المنتج.';

        return redirect()->back()->with('success', $message);
    }

    public function destroy(int $id): RedirectResponse
    {
        $this->productService->delete($id);

        return redirect()->route('admin.products.index')->with('success', 'تم أرشفة المنتج بنجاح.');
    }

    /**
     * @return array<string, mixed>
     */
    private function formLookups(): array
    {
        return [
            'categories' => $this->categoryService->listActive(),
            'sections' => $this->sectionService->listActive(),
            'brands' => $this->brandService->listActive(),
            'colors' => $this->attributeService->listActiveColors(),
            'sizes' => $this->attributeService->listActiveSizes(),
            'genders' => Gender::options(),
            'fits' => Fit::options(),
        ];
    }
}
