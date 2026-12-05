<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\Models\Category;
use App\Models\Color;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Size;
use App\Services\CartService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CartServiceTest extends TestCase
{
    use RefreshDatabase;

    protected CartService $cartService;

    protected Category $category;

    protected function setUp(): void
    {
        parent::setUp();
        $this->cartService = new CartService;
        $this->category = Category::create([
            'name' => 'تيشيرتات وبولو',
            'slug' => 'tshirts-polo',
            'image' => 'default-cat.jpg',
        ]);
    }

    public function test_can_add_fashion_variants_as_distinct_cart_items(): void
    {
        $colorBlack = Color::create(['name' => 'أسود فحمي', 'hex' => '#262220']);
        $sizeM = Size::create(['name' => 'M', 'type' => 'clothing', 'sort_order' => 1]);
        $sizeL = Size::create(['name' => 'L', 'type' => 'clothing', 'sort_order' => 2]);

        $product = Product::create([
            'name' => 'تيشيرت قطن مصري فاخر',
            'slug' => 'egyptian-cotton-tee',
            'category_id' => $this->category->id,
            'price' => 450.00,
            'stock_quantity' => 20,
            'quantity' => 20,
            'is_active' => true,
            'is_available' => true,
        ]);

        $variantM = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $colorBlack->id,
            'size_id' => $sizeM->id,
            'sku' => 'TEE-BLK-M',
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $variantL = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $colorBlack->id,
            'size_id' => $sizeL->id,
            'sku' => 'TEE-BLK-L',
            'price' => 490.00,
            'stock_quantity' => 10,
            'is_active' => true,
        ]);

        $resultM = $this->cartService->addProduct($product->id, 1, null, $variantM->id);
        $this->assertTrue($resultM['success']);
        $this->assertEquals(450.00, $resultM['item']['price']);
        $this->assertSame($variantM->id, $resultM['item']['variant_id']);

        $resultL = $this->cartService->addProduct($product->id, 2, null, $variantL->id);
        $this->assertTrue($resultL['success']);
        $this->assertEquals(490.00, $resultL['item']['price']);
        $this->assertSame($variantL->id, $resultL['item']['variant_id']);

        $this->assertCount(2, $this->cartService->getItems());
        $this->assertSame(3, $this->cartService->getCount());
    }

    public function test_enforces_stock_limit_of_max_one_piece_when_stock_is_five_or_less(): void
    {
        $limitedProduct = Product::create([
            'name' => 'جاكيت جلد إصدار محدود',
            'slug' => 'limited-leather-jacket',
            'category_id' => $this->category->id,
            'price' => 1850.00,
            'stock_quantity' => 3, // <= 5 limited stock
            'quantity' => 3,
            'is_active' => true,
            'is_available' => true,
        ]);

        // Adding 1 piece should succeed
        $firstAdd = $this->cartService->addProduct($limitedProduct->id, 1);
        $this->assertTrue($firstAdd['success']);

        // Attempting to add a 2nd piece should fail with limit error
        $secondAdd = $this->cartService->addProduct($limitedProduct->id, 1);
        $this->assertFalse($secondAdd['success']);
        $this->assertStringContainsString('5 قطع أو أقل', $secondAdd['message']);
    }

    public function test_can_update_quantity_and_remove_items(): void
    {
        $product = Product::create([
            'name' => 'قميص كتان صيفي',
            'slug' => 'linen-summer-shirt',
            'category_id' => $this->category->id,
            'price' => 40.00,
            'stock_quantity' => 50,
            'quantity' => 50,
            'is_active' => true,
            'is_available' => true,
        ]);

        $this->cartService->addProduct($product->id, 2);
        $this->assertEquals(2, $this->cartService->getCount());

        $this->cartService->updateQuantity('product_'.$product->id, 5);
        $this->assertEquals(5, $this->cartService->getCount());

        $this->cartService->removeItem('product_'.$product->id);
        $this->assertEquals(0, $this->cartService->getCount());
    }
}
