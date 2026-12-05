<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('return_requests')) {
            Schema::create('return_requests', function (Blueprint $table): void {
                $table->id();
                $table->string('request_number', 50)->unique();
                $table->foreignId('order_id')->constrained('orders')->cascadeOnDelete();
                $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
                $table->string('type', 20)->default('return');
                $table->string('status', 20)->default('pending');
                $table->text('reason');
                $table->text('admin_notes')->nullable();
                $table->decimal('refund_amount', 10, 2)->default(0);
                $table->boolean('stock_restored')->default(false);
                $table->timestamp('processed_at')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->index(['order_id', 'status'], 'return_requests_order_status_idx');
                $table->index(['user_id', 'created_at'], 'return_requests_user_date_idx');
                $table->index('status', 'return_requests_status_idx');
            });
        }

        if (! Schema::hasTable('return_request_items')) {
            Schema::create('return_request_items', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('return_request_id')->constrained('return_requests')->cascadeOnDelete();
                $table->foreignId('order_item_id')->constrained('order_items')->cascadeOnDelete();
                $table->foreignId('variant_id')->nullable()->constrained('product_variants')->nullOnDelete();
                $table->foreignId('exchange_variant_id')->nullable()->constrained('product_variants')->nullOnDelete();
                $table->unsignedInteger('quantity')->default(1);
                $table->timestamps();

                $table->index('return_request_id', 'return_request_items_req_idx');
                $table->index('order_item_id', 'return_request_items_order_item_idx');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('return_request_items');
        Schema::dropIfExists('return_requests');
    }
};
