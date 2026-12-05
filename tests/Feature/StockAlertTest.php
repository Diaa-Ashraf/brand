<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Jobs\Product\NotifyBackInStock;
use App\Mail\VariantBackInStockMail;
use App\Models\Category;
use App\Models\Color;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Size;
use App\Models\StockAlert;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class StockAlertTest extends TestCase
{
    use RefreshDatabase;

    private function createOutOfStockVariantFixture(): array
    {
        $category = Category::create([
            'name' => 'جاكيتات',
            'slug' => 'jackets',
            'image' => 'cat.jpg',
            'is_active' => true,
        ]);

        $color = Color::create(['name' => 'بني دافئ', 'hex' => '#8A3A20']);
        $size = Size::create(['name' => 'L', 'sort_order' => 3]);

        $product = Product::create([
            'name' => 'جاكيت كتان موسمي',
            'slug' => 'linen-jacket',
            'category_id' => $category->id,
            'price' => 1200.00,
            'stock_quantity' => 0,
            'quantity' => 0,
            'is_active' => true,
            'is_available' => false,
        ]);

        $variant = ProductVariant::create([
            'product_id' => $product->id,
            'color_id' => $color->id,
            'size_id' => $size->id,
            'sku' => 'JKT-01-BRN-L',
            'stock_quantity' => 0,
            'is_active' => true,
        ]);

        return compact('category', 'color', 'size', 'product', 'variant');
    }

    public function test_customer_can_subscribe_to_out_of_stock_variant_alert_without_duplicates(): void
    {
        $fx = $this->createOutOfStockVariantFixture();

        $first = $this->postJson(route('stock-alerts.store'), [
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'Customer@Example.com',
            'phone' => '01012345678',
        ]);

        $first->assertCreated()->assertJson(['success' => true]);

        $second = $this->postJson(route('stock-alerts.store'), [
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'customer@example.com',
        ]);

        $second->assertCreated();
        $this->assertSame(1, StockAlert::count());
        $this->assertDatabaseHas('stock_alerts', [
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'customer@example.com',
            'notified_at' => null,
        ]);
    }

    public function test_subscribing_for_in_stock_variant_returns_arabic_validation_error(): void
    {
        $fx = $this->createOutOfStockVariantFixture();
        $fx['variant']->update(['stock_quantity' => 5]);

        $res = $this->postJson(route('stock-alerts.store'), [
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'buyer@example.com',
        ]);

        $res->assertStatus(422)
            ->assertJsonValidationErrors('variant_id');
    }

    public function test_restocking_variant_dispatches_job_and_sends_mail_in_strict_mode(): void
    {
        Queue::fake();
        $fx = $this->createOutOfStockVariantFixture();

        StockAlert::create([
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'notify@example.com',
        ]);

        $fx['variant']->update(['stock_quantity' => 4]);

        Queue::assertPushed(NotifyBackInStock::class, static function (NotifyBackInStock $job) use ($fx): bool {
            return $job->variantId === $fx['variant']->id;
        });

        Mail::fake();
        (new NotifyBackInStock($fx['variant']->id))->handle();

        Mail::assertSent(VariantBackInStockMail::class, static function (VariantBackInStockMail $mail): bool {
            return $mail->hasTo('notify@example.com');
        });

        $rendered = (new VariantBackInStockMail($fx['variant']->fresh(['product.deals', 'color', 'size'])))->render();
        $this->assertStringContainsString($fx['product']->name, $rendered);

        $this->assertNotNull(StockAlert::first()->notified_at);

        // Customer can re-subscribe once previous alert was already notified
        $fx['variant']->update(['stock_quantity' => 0]);
        $resub = $this->postJson(route('stock-alerts.store'), [
            'product_id' => $fx['product']->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'notify@example.com',
        ]);
        $resub->assertCreated();
        $this->assertSame(2, StockAlert::count());
    }

    public function test_reactivating_variant_dispatches_job_and_mismatched_variant_fails(): void
    {
        Queue::fake();
        $fx = $this->createOutOfStockVariantFixture();
        $otherProduct = Product::create([
            'name' => 'بنطلون آخر',
            'slug' => 'other-pants',
            'category_id' => $fx['category']->id,
            'price' => 500.00,
            'stock_quantity' => 0,
            'quantity' => 0,
            'is_active' => true,
            'is_available' => false,
        ]);

        $this->postJson(route('stock-alerts.store'), [
            'product_id' => $otherProduct->id,
            'variant_id' => $fx['variant']->id,
            'email' => 'mismatch@example.com',
        ])->assertStatus(422)->assertJsonValidationErrors('variant_id');

        $fx['variant']->update(['is_active' => false, 'stock_quantity' => 3]);
        Queue::assertNothingPushed();

        $fx['variant']->update(['is_active' => true]);
        Queue::assertPushed(NotifyBackInStock::class);
    }
}
