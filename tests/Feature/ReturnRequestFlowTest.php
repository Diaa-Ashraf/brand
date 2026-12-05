<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Enums\Order\ReturnStatus;
use App\Enums\Order\ReturnType;
use App\Jobs\Order\SendReturnStatusMail;
use App\Mail\ReturnStatusChangedMail;
use App\Models\Category;
use App\Models\Color;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\ReturnRequest;
use App\Models\Size;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Illuminate\Validation\ValidationException;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class ReturnRequestFlowTest extends TestCase
{
    use RefreshDatabase;

    private function createDeliveredOrderFixture(): array
    {
        $adminRole = Role::firstOrCreate(
            ['name' => 'admin', 'guard_name' => 'web'],
            ['display_name' => 'مدير']
        );

        $customer = User::factory()->create()->fresh();
        $admin = User::factory()->create()->fresh();
        $admin->assignRole($adminRole);

        $category = Category::create([
            'name' => 'بناطيل',
            'slug' => 'pants',
            'image' => 'cat.jpg',
            'is_active' => true,
        ]);

        $color = Color::create(['name' => 'بيج', 'hex' => '#D9B98C']);
        $sizeM = Size::create(['name' => 'M', 'sort_order' => 1]);
        $sizeL = Size::create(['name' => 'L', 'sort_order' => 2]);

        $product = Product::create([
            'name' => 'بنطلون كتان',
            'slug' => 'linen-pants',
            'category_id' => $category->id,
            'price' => 800.00,
            'stock_quantity' => 10,
            'quantity' => 10,
            'is_active' => true,
            'is_available' => true,
        ]);

        $variantM = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $color->id,
            'size_id' => $sizeM->id,
            'sku' => 'PNT-BEG-M',
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        $variantL = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $color->id,
            'size_id' => $sizeL->id,
            'sku' => 'PNT-BEG-L',
            'stock_quantity' => 5,
            'is_active' => true,
        ]);

        $order = Order::create([
            'public_order_id' => 'HOR-RET-1001',
            'order_number' => 'HOR-RET-1001',
            'user_id' => $customer->id,
            'customer_name' => $customer->name,
            'phone' => '01012345678',
            'total_price' => 1600.00,
            'status' => Order::STATUS_DELIVERED,
            'delivery_type' => Order::DELIVERY_TYPE_DELIVERY,
            'address' => 'القاهرة',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'delivered_at' => now()->subDays(2),
        ]);

        $orderItem = OrderItem::create([
            'order_id' => $order->id,
            'product_id' => $product->id,
            'variant_id' => $variantM->id,
            'color_name' => 'بيج',
            'size_name' => 'M',
            'variant_sku' => 'PNT-BEG-M',
            'price' => 800.00,
            'total_price' => 1600.00,
            'quantity' => 2,
        ]);

        return compact('customer', 'admin', 'product', 'variantM', 'variantL', 'order', 'orderItem');
    }

    public function test_non_delivered_or_expired_order_is_rejected_from_returns(): void
    {
        $fx = $this->createDeliveredOrderFixture();
        $fx['order']->update(['status' => Order::STATUS_PENDING]);

        $this->actingAs($fx['customer'])
            ->get(route('account.returns.create', $fx['order']->id))
            ->assertStatus(302);

        $fx['order']->update([
            'status' => Order::STATUS_DELIVERED,
            'delivered_at' => now()->subDays(20),
        ]);

        try {
            app(\App\Services\Order\ReturnRequestService::class)
                ->getEligibleOrder($fx['order']->id, $fx['customer']->id);
            $this->fail('Expected ValidationException for expired return window.');
        } catch (ValidationException $e) {
            $this->assertArrayHasKey('order_id', $e->errors());
        }
    }

    public function test_customer_can_submit_exchange_and_admin_approval_receipt_synchronizes_stock_once(): void
    {
        Queue::fake();
        $fx = $this->createDeliveredOrderFixture();

        $res = $this->actingAs($fx['customer'])
            ->post(route('account.returns.store', $fx['order']->id), [
                'type' => ReturnType::EXCHANGE->value,
                'reason' => 'المقاس ضيق قليلاً وأريد تبديله إلى مقاس L',
                'items' => [
                    [
                        'order_item_id' => $fx['orderItem']->id,
                        'quantity' => 1,
                        'exchange_variant_id' => $fx['variantL']->id,
                    ],
                ],
            ]);

        $returnRequest = ReturnRequest::firstOrFail();
        $res->assertRedirect(route('account.returns.show', $returnRequest->id));
        Queue::assertPushed(SendReturnStatusMail::class);

        $this->actingAs($fx['admin'])
            ->put(route('admin.returns.update', $returnRequest->id), [
                'status' => ReturnStatus::APPROVED->value,
                'admin_notes' => 'تمت الموافقة وسيتم التواصل للاستلام.',
            ])
            ->assertRedirect(route('admin.returns.show', $returnRequest->id));

        $this->assertFalse($returnRequest->fresh()->stock_restored);

        $this->actingAs($fx['admin'])
            ->put(route('admin.returns.update', $returnRequest->id), [
                'status' => ReturnStatus::RECEIVED->value,
                'admin_notes' => 'تم فحص القطعة واستلامها.',
            ])
            ->assertRedirect(route('admin.returns.show', $returnRequest->id));

        $this->assertTrue($returnRequest->fresh()->stock_restored);
        $this->assertSame(6, $fx['variantM']->fresh()->stock_quantity);
        $this->assertSame(4, $fx['variantL']->fresh()->stock_quantity);
        $this->assertSame(10, $fx['product']->fresh()->stock_quantity);

        // Moving received -> completed must NOT double-restore/deduct stock
        $this->actingAs($fx['admin'])
            ->put(route('admin.returns.update', $returnRequest->id), [
                'status' => ReturnStatus::COMPLETED->value,
            ])
            ->assertRedirect(route('admin.returns.show', $returnRequest->id));

        $this->assertSame(6, $fx['variantM']->fresh()->stock_quantity);
        $this->assertSame(4, $fx['variantL']->fresh()->stock_quantity);

        Mail::fake();
        (new SendReturnStatusMail($returnRequest->id))->handle();
        Mail::assertSent(ReturnStatusChangedMail::class);

        $rendered = (new ReturnStatusChangedMail($returnRequest->fresh(['user:id,name,email', 'order:id,public_order_id,order_number'])))->render();
        $this->assertStringContainsString($returnRequest->request_number, $rendered);
    }

    public function test_customer_and_admin_return_pages_render_cleanly_in_strict_mode(): void
    {
        Queue::fake();
        $fx = $this->createDeliveredOrderFixture();

        $returnRequest = app(\App\Services\Order\ReturnRequestService::class)->createRequest(
            $fx['customer']->id,
            $fx['order']->id,
            [
                'type' => ReturnType::RETURN->value,
                'reason' => 'الخامة غير مناسبة للطقس',
                'items' => [
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 1],
                ],
            ]
        );

        $this->actingAs($fx['customer'])
            ->get(route('account.returns.index'))
            ->assertOk()
            ->assertSee($returnRequest->request_number);

        $this->actingAs($fx['customer'])
            ->get(route('account.returns.create', $fx['order']->id))
            ->assertOk()
            ->assertSee('بنطلون كتان');

        $this->actingAs($fx['customer'])
            ->get(route('account.returns.show', $returnRequest->id))
            ->assertOk()
            ->assertSee($returnRequest->request_number);

        $this->actingAs($fx['admin'])
            ->get(route('admin.returns.index'))
            ->assertOk()
            ->assertSee($returnRequest->request_number);

        $this->actingAs($fx['admin'])
            ->get(route('admin.returns.show', $returnRequest->id))
            ->assertOk()
            ->assertSee($returnRequest->request_number);
    }

    public function test_idor_duplicate_row_quantities_and_invalid_transitions_are_blocked(): void
    {
        Queue::fake();
        $fx = $this->createDeliveredOrderFixture();
        $otherCustomer = User::factory()->create()->fresh();

        $this->actingAs($otherCustomer)
            ->get(route('account.returns.create', $fx['order']->id))
            ->assertNotFound();

        $this->actingAs($otherCustomer)
            ->post(route('account.returns.store', $fx['order']->id), [
                'type' => ReturnType::RETURN->value,
                'reason' => 'محاولة الوصول لطلب مستخدم آخر',
                'items' => [
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 1],
                ],
            ])
            ->assertNotFound();

        // Duplicate order_item_id rows whose sum exceeds purchased quantity (2) must be rejected
        $this->actingAs($fx['customer'])
            ->post(route('account.returns.store', $fx['order']->id), [
                'type' => ReturnType::RETURN->value,
                'reason' => 'محاولة تكرار نفس الصنف لتجاوز الكمية المسموحة',
                'items' => [
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 2],
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 1],
                ],
            ])
            ->assertSessionHasErrors('items');

        // Create second order item to test cumulative exchange stock validation across two rows
        $secondItem = OrderItem::create([
            'order_id' => $fx['order']->id,
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variantM']->id,
            'color_name' => 'بيج',
            'size_name' => 'M',
            'variant_sku' => 'PNT-BEG-M',
            'price' => 800.00,
            'total_price' => 3200.00,
            'quantity' => 4,
        ]);
        $fx['variantL']->update(['stock_quantity' => 3]);

        $this->actingAs($fx['customer'])
            ->post(route('account.returns.store', $fx['order']->id), [
                'type' => ReturnType::EXCHANGE->value,
                'reason' => 'اختبار تجاوز المخزون البديل عبر صفين',
                'items' => [
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 2, 'exchange_variant_id' => $fx['variantL']->id],
                    ['order_item_id' => $secondItem->id, 'quantity' => 2, 'exchange_variant_id' => $fx['variantL']->id],
                ],
            ])
            ->assertSessionHasErrors('items');

        $returnRequest = app(\App\Services\Order\ReturnRequestService::class)->createRequest(
            $fx['customer']->id,
            $fx['order']->id,
            [
                'type' => ReturnType::RETURN->value,
                'reason' => 'طلب صحيح للتحقق من الصلاحيات والحالات',
                'items' => [
                    ['order_item_id' => $fx['orderItem']->id, 'quantity' => 1],
                ],
            ]
        );

        $this->actingAs($otherCustomer)
            ->get(route('account.returns.show', $returnRequest->id))
            ->assertNotFound();

        // Pending -> Completed directly is an invalid state transition
        $this->actingAs($fx['admin'])
            ->put(route('admin.returns.update', $returnRequest->id), [
                'status' => ReturnStatus::COMPLETED->value,
            ])
            ->assertSessionHasErrors('status');

        Queue::fake();
        // No-op status save (pending -> pending with admin notes) must not re-dispatch email
        $this->actingAs($fx['admin'])
            ->put(route('admin.returns.update', $returnRequest->id), [
                'status' => ReturnStatus::PENDING->value,
                'admin_notes' => 'قيد المراجعة المبدئية.',
            ])
            ->assertRedirect(route('admin.returns.show', $returnRequest->id));
        Queue::assertNothingPushed();

        // Non-numeric route segment yields 404 rather than 500 TypeError
        $this->actingAs($fx['customer'])
            ->get('/account/returns/abc')
            ->assertNotFound();
    }
}
