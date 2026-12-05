<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('stock_alerts')) {
            Schema::create('stock_alerts', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
                $table->foreignId('variant_id')->nullable()->constrained('product_variants')->cascadeOnDelete();
                $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
                $table->string('email');
                $table->string('phone', 30)->nullable();
                $table->timestamp('notified_at')->nullable();
                $table->timestamps();

                $table->index(['variant_id', 'notified_at'], 'stock_alerts_variant_pending_idx');
                $table->index(['product_id', 'notified_at'], 'stock_alerts_product_pending_idx');
                $table->index('email', 'stock_alerts_email_idx');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_alerts');
    }
};
