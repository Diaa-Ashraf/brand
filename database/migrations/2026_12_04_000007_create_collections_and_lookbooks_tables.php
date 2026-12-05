<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('collections')) {
            Schema::create('collections', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('section_id')->nullable()->constrained('sections')->nullOnDelete();
                $table->string('name');
                $table->string('slug')->unique();
                $table->string('season', 100)->nullable();
                $table->text('description')->nullable();
                $table->string('image')->nullable();
                $table->timestamp('starts_at')->nullable();
                $table->timestamp('ends_at')->nullable();
                $table->integer('sort_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();

                $table->index(['is_active', 'sort_order'], 'collections_active_sort_idx');
                $table->index('section_id', 'collections_section_idx');
            });
        }

        if (! Schema::hasTable('collection_product')) {
            Schema::create('collection_product', function (Blueprint $table): void {
                $table->foreignId('collection_id')->constrained('collections')->cascadeOnDelete();
                $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
                $table->integer('sort_order')->default(0);

                $table->primary(['collection_id', 'product_id']);
                $table->index('product_id', 'collection_product_product_idx');
            });
        }

        if (! Schema::hasTable('lookbooks')) {
            Schema::create('lookbooks', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('collection_id')->nullable()->constrained('collections')->nullOnDelete();
                $table->string('title');
                $table->string('slug')->unique();
                $table->string('subtitle')->nullable();
                $table->text('description')->nullable();
                $table->string('image')->nullable();
                $table->integer('sort_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();

                $table->index(['is_active', 'sort_order'], 'lookbooks_active_sort_idx');
                $table->index('collection_id', 'lookbooks_collection_idx');
            });
        }

        if (! Schema::hasTable('lookbook_items')) {
            Schema::create('lookbook_items', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('lookbook_id')->constrained('lookbooks')->cascadeOnDelete();
                $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
                $table->decimal('x_percent', 5, 2)->default(50.00);
                $table->decimal('y_percent', 5, 2)->default(50.00);
                $table->string('note')->nullable();
                $table->integer('sort_order')->default(0);
                $table->timestamps();

                $table->unique(['lookbook_id', 'product_id'], 'lookbook_items_unique');
                $table->index('product_id', 'lookbook_items_product_idx');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('lookbook_items');
        Schema::dropIfExists('lookbooks');
        Schema::dropIfExists('collection_product');
        Schema::dropIfExists('collections');
    }
};
