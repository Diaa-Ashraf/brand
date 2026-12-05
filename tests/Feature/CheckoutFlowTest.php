<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Branch;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Tests\TestCase;

class CheckoutFlowTest extends TestCase
{
    use RefreshDatabase;

    protected Category $category;

    protected Product $product;

    protected Branch $branch;

    protected function setUp(): void
    {
        parent::setUp();

        $this->category = Category::create([
            'name' => 'القمصان والبولو',
            'slug' => 'shirts-polo',
            'image' => 'default-cat.jpg',
        ]);

        $this->product = Product::create([
            'name' => 'قميص كتان كلاسيك',
            'slug' => 'classic-linen-shirt',
            'category_id' => $this->category->id,
            'price' => 640.00,
            'stock_quantity' => 25,
            'quantity' => 25,
            'is_active' => true,
            'is_available' => true,
        ]);

        $this->branch = Branch::create([
            'name' => 'فرع حدائق الأهرام الرئيسي',
            'slug' => 'hadayek-ahram-main',
            'address' => '٢٢ع حدائق الأهرام، بوابة حورس',
            'phone' => '01011112222',
            'is_active' => true,
        ]);
    }

    public function test_complete_checkout_flow_with_cash_on_delivery(): void
    {
        // 1. Add product to cart
        $this->postJson(route('AddToCart', $this->product->id), [
            'quantity' => 1,
        ])->assertOk();

        // 2. Submit checkout order with Cash on Delivery
        $checkoutData = [
            'name' => 'محمد إبراهيم',
            'phone' => '01012345678',
            'branch_id' => $this->branch->id,
            'address' => 'حدائق الأهرام، بوابة حورس',
            'delivery_type' => Order::DELIVERY_TYPE_DELIVERY,
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'notes' => 'يرجى الاتصال قبل الوصول بـ 10 دقائق',
        ];

        $response = $this->post(route('checkout.place'), $checkoutData);
        $response->assertSessionHasNoErrors();

        // Should create order
        $this->assertDatabaseHas('orders', [
            'customer_name' => 'محمد إبراهيم',
            'phone' => '01012345678',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'status' => Order::STATUS_PENDING,
        ]);

        $order = Order::where('phone', '01012345678')->first();
        $this->assertNotNull($order);
        $this->assertCount(1, $order->orderItems);
        $this->assertEquals(640.00, $order->orderItems->first()->price);

        // Stock should be deducted
        $this->assertEquals(24, $this->product->fresh()->stock_quantity);
    }

    public function test_complete_checkout_flow_with_instapay_and_receipt_upload(): void
    {
        // 1. Add product to cart
        $this->postJson(route('AddToCart', $this->product->id), [
            'quantity' => 2,
        ])->assertOk();

        $receiptFile = UploadedFile::fake()->image('receipt.jpg', 600, 600);

        // 2. Submit checkout with InstaPay
        $checkoutData = [
            'name' => 'سارة حسام',
            'phone' => '01122334455',
            'branch_id' => $this->branch->id,
            'address' => 'العامرية، مساكن العرائس',
            'delivery_type' => Order::DELIVERY_TYPE_DELIVERY,
            'payment_method' => Order::PAYMENT_METHOD_INSTAPAY,
            'instapay_reference' => 'INSTA-88992211',
            'payment_proof_image' => $receiptFile,
        ];

        $response = $this->post(route('checkout.place'), $checkoutData);
        $response->assertSessionHasNoErrors();

        // Should create order with status UNDER_REVIEW for InstaPay verification
        $this->assertDatabaseHas('orders', [
            'customer_name' => 'سارة حسام',
            'payment_method' => Order::PAYMENT_METHOD_INSTAPAY,
            'instapay_reference' => 'INSTA-88992211',
            'status' => Order::STATUS_UNDER_REVIEW,
        ]);

        $order = Order::where('phone', '01122334455')->first();
        $this->assertNotNull($order);
        $this->assertNotNull($order->payment_proof_image);

        // Stock should be deducted by 2
        $this->assertEquals(23, $this->product->fresh()->stock_quantity);
    }

    public function test_complete_checkout_flow_with_simple_cash_string(): void
    {
        $this->postJson(route('AddToCart', $this->product->id), [
            'quantity' => 1,
        ])->assertOk();

        $checkoutData = [
            'name' => 'أحمد سمير',
            'phone' => '01234567890',
            'branch_id' => $this->branch->id,
            'delivery_type' => Order::DELIVERY_TYPE_DELIVERY,
            'payment_method' => 'cash',
            'address' => 'العامرية بجوار كوبري العامرية',
        ];

        $response = $this->post(route('checkout.place'), $checkoutData);
        $response->assertSessionHasNoErrors();

        $this->assertDatabaseHas('orders', [
            'customer_name' => 'أحمد سمير',
            'phone' => '01234567890',
            'payment_method' => Order::PAYMENT_METHOD_CASH,
            'status' => Order::STATUS_PENDING,
        ]);
    }
}
