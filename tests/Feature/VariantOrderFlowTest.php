<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Color;
use App\Models\Lookbook;
use App\Models\LookbookItem;
use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Size;
use App\Models\User;
use App\Services\CartService;
use App\Services\OrderService;
use Exception;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class VariantOrderFlowTest extends TestCase
{
    use RefreshDatabase;

    private function createVariantFixture(int $beigeStock = 8, int $oliveStock = 6): array
    {
        $category = Category::create([
            'name' => 'قمصان كتان',
            'slug' => 'linen-shirts',
            'image' => 'cat.jpg',
            'is_active' => true,
        ]);

        $beige = Color::create(['name' => 'بيج رملي', 'hex' => '#D9B98C']);
        $olive = Color::create(['name' => 'زيتوني', 'hex' => '#5E6B3A']);
        $sizeM = Size::create(['name' => 'M', 'sort_order' => 2]);
        $sizeL = Size::create(['name' => 'L', 'sort_order' => 3]);

        $product = Product::create([
            'name' => 'قميص كتان أتيليه',
            'slug' => 'atelier-linen-shirt',
            'sku' => 'ATL-SH-01',
            'category_id' => $category->id,
            'price' => 650.00,
            'stock_quantity' => $beigeStock + $oliveStock,
            'quantity' => $beigeStock + $oliveStock,
            'is_active' => true,
            'is_available' => true,
        ]);

        $variantBeigeM = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $beige->id,
            'size_id' => $sizeM->id,
            'sku' => 'ATL-SH-01-BEG-M',
            'stock_quantity' => $beigeStock,
            'is_active' => true,
        ]);

        $variantOliveL = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $olive->id,
            'size_id' => $sizeL->id,
            'sku' => 'ATL-SH-01-OLV-L',
            'price' => 700.00,
            'stock_quantity' => $oliveStock,
            'is_active' => true,
        ]);

        return compact('category', 'product', 'variantBeigeM', 'variantOliveL', 'beige', 'olive', 'sizeM', 'sizeL');
    }

    public function test_cart_keys_by_variant_and_requires_variant_when_multiple_exist(): void
    {
        $fx = $this->createVariantFixture();
        $cart = app(CartService::class);

        $noVariant = $cart->addProduct($fx['product']->id, 1);
        $this->assertFalse($noVariant['success']);

        $first = $cart->addProduct($fx['product']->id, 2, null, $fx['variantBeigeM']->id);
        $second = $cart->addProduct($fx['product']->id, 1, null, $fx['variantOliveL']->id);

        $this->assertTrue($first['success']);
        $this->assertTrue($second['success']);
        $this->assertCount(2, $cart->getItems());
        $this->assertSame(650.0, (float) $first['item']['price']);
        $this->assertSame(700.0, (float) $second['item']['price']);
        $this->assertSame('بيج رملي', $first['item']['color_name']);
        $this->assertSame('M', $first['item']['size_name']);
    }

    public function test_checkout_deducts_variant_stock_atomically_and_saves_snapshot_and_restores_on_cancel(): void
    {
        $fx = $this->createVariantFixture(8, 6);
        $cart = app(CartService::class);
        $orderService = app(OrderService::class);

        $cart->addProduct($fx['product']->id, 2, null, $fx['variantBeigeM']->id);
        $cart->addProduct($fx['product']->id, 1, null, $fx['variantOliveL']->id);

        $totals = $cart->getTotals('pickup');
        $order = $orderService->createOrder([
            'name' => 'عمر حسن',
            'phone' => '01012345678',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'delivery_type' => Order::DELIVERY_TYPE_PICKUP,
        ], $cart->getItems(), $totals);

        $this->assertDatabaseHas('order_items', [
            'order_id' => $order->id,
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variantBeigeM']->id,
            'color_name' => 'بيج رملي',
            'size_name' => 'M',
            'variant_sku' => 'ATL-SH-01-BEG-M',
            'quantity' => 2,
        ]);

        $this->assertSame(6, $fx['variantBeigeM']->fresh()->stock_quantity);
        $this->assertSame(5, $fx['variantOliveL']->fresh()->stock_quantity);
        $this->assertSame(11, $fx['product']->fresh()->stock_quantity);

        $orderService->updateStatus($order, Order::STATUS_CANCELLED, 'إلغاء تجريبي');
        $this->assertSame(8, $fx['variantBeigeM']->fresh()->stock_quantity);
        $this->assertSame(6, $fx['variantOliveL']->fresh()->stock_quantity);
        $this->assertSame(14, $fx['product']->fresh()->stock_quantity);
    }

    public function test_order_rolls_back_when_variant_stock_becomes_insufficient(): void
    {
        $fx = $this->createVariantFixture(8, 6);
        $cart = app(CartService::class);
        $orderService = app(OrderService::class);

        $cart->addProduct($fx['product']->id, 2, null, $fx['variantBeigeM']->id);
        $items = $cart->getItems();
        $totals = $cart->getTotals('pickup');

        // Simulate concurrent order reducing remaining stock to 1
        $fx['variantBeigeM']->update(['stock_quantity' => 1]);

        try {
            $orderService->createOrder([
                'name' => 'سارة أحمد',
                'phone' => '01098765432',
                'payment_method' => Order::PAYMENT_METHOD_CASH,
            ], $items, $totals);
            $this->fail('Expected insufficient stock exception.');
        } catch (Exception $e) {
            $this->assertSame(0, Order::count());
            $this->assertSame(1, $fx['variantBeigeM']->fresh()->stock_quantity);
        }
    }

    public function test_lookbook_bulk_add_endpoint_adds_selected_variants(): void
    {
        $fx = $this->createVariantFixture(8, 6);
        $lookbook = Lookbook::create([
            'title' => 'إطلالة الصباح',
            'slug' => 'morning-look',
            'is_active' => true,
        ]);
        LookbookItem::create([
            'lookbook_id' => $lookbook->id,
            'product_id' => $fx['product']->id,
            'x_percent' => 45,
            'y_percent' => 50,
            'sort_order' => 1,
        ]);

        $response = $this->postJson(route('lookbook.add-to-cart', $lookbook->id), [
            'variants' => [$fx['product']->id => $fx['variantOliveL']->id],
        ]);

        $response->assertOk()
            ->assertJson([
                'success' => true,
                'added_count' => 1,
                'cart_count' => 1,
            ]);
    }

    public function test_cumulative_multi_line_variant_quantity_exceeding_stock_rolls_back(): void
    {
        $fx = $this->createVariantFixture(7, 6);
        $cart = app(CartService::class);
        $orderService = app(OrderService::class);

        $cart->addProduct($fx['product']->id, 4, 'ملاحظة 1', $fx['variantBeigeM']->id);
        $cart->addProduct($fx['product']->id, 4, 'ملاحظة 2', $fx['variantBeigeM']->id);

        try {
            $orderService->createOrder([
                'name' => 'أحمد علي',
                'phone' => '01055555555',
                'payment_method' => Order::PAYMENT_METHOD_CASH,
            ], $cart->getItems(), $cart->getTotals('pickup'));
            $this->fail('Expected cumulative variant stock exception.');
        } catch (Exception $e) {
            $this->assertSame(0, Order::count());
            $this->assertSame(7, $fx['variantBeigeM']->fresh()->stock_quantity);
        }
    }

    public function test_cancelled_to_pending_reactivation_rededucts_variant_stock_or_fails(): void
    {
        $fx = $this->createVariantFixture(8, 6);
        $cart = app(CartService::class);
        $orderService = app(OrderService::class);

        $cart->addProduct($fx['product']->id, 3, null, $fx['variantBeigeM']->id);
        $order = $orderService->createOrder([
            'name' => 'منى عادل',
            'phone' => '01022222222',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
        ], $cart->getItems(), $cart->getTotals('pickup'));

        $this->assertSame(5, $fx['variantBeigeM']->fresh()->stock_quantity);
        $orderService->updateStatus($order, Order::STATUS_CANCELLED, 'إلغاء');
        $this->assertSame(8, $fx['variantBeigeM']->fresh()->stock_quantity);

        $orderService->updateStatus($order->fresh(), Order::STATUS_PENDING);
        $this->assertSame(5, $fx['variantBeigeM']->fresh()->stock_quantity);

        $orderService->updateStatus($order->fresh(), Order::STATUS_CANCELLED, 'إلغاء ثان');
        $fx['variantBeigeM']->update(['stock_quantity' => 2]);

        $this->expectException(Exception::class);
        $orderService->updateStatus($order->fresh(), Order::STATUS_PENDING);
    }

    public function test_cart_checkout_and_order_views_render_cleanly_in_strict_mode(): void
    {
        $fx = $this->createVariantFixture(8, 6);
        $adminRole = Role::firstOrCreate(
            ['name' => 'admin', 'guard_name' => 'web'],
            ['display_name' => 'مدير']
        );
        $user = User::factory()->create()->fresh();
        $user->assignRole($adminRole);
        $cart = app(CartService::class);
        $orderService = app(OrderService::class);

        $cart->addProduct($fx['product']->id, 2, null, $fx['variantBeigeM']->id);

        $this->actingAs($user)
            ->get(route('cart'))
            ->assertOk()
            ->assertSee('بيج رملي')
            ->assertSee('M');

        $this->actingAs($user)
            ->get(route('checkout.index'))
            ->assertOk()
            ->assertSee('بيج رملي');

        $order = $orderService->createOrder([
            'name' => $user->name,
            'phone' => '01011112222',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'delivery_type' => Order::DELIVERY_TYPE_PICKUP,
        ], $cart->getItems(), $cart->getTotals('pickup'), $user);

        $this->actingAs($user)
            ->get(route('checkout.confirmation', $order->public_order_id))
            ->assertOk()
            ->assertSee('بيج رملي / M');

        $this->actingAs($user)
            ->get(route('account.orders.show', $order->id))
            ->assertOk()
            ->assertSee('بيج رملي / M')
            ->assertSee('ATL-SH-01-BEG-M');

        $this->actingAs($user)
            ->get(route('admin.orders.show', $order->id))
            ->assertOk()
            ->assertSee('بيج رملي / M')
            ->assertSee('ATL-SH-01-BEG-M');
    }
}
