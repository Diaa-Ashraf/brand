<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('order_items')) {
            return;
        }

        Schema::table('order_items', function (Blueprint $table): void {
            if (! Schema::hasColumn('order_items', 'variant_id')) {
                $table->foreignId('variant_id')
                    ->nullable()
                    ->after('product_id')
                    ->constrained('product_variants')
                    ->nullOnDelete();
                $table->index('variant_id', 'order_items_variant_idx');
            }

            if (! Schema::hasColumn('order_items', 'color_name')) {
                $table->string('color_name', 100)->nullable()->after('variant_id');
            }

            if (! Schema::hasColumn('order_items', 'size_name')) {
                $table->string('size_name', 50)->nullable()->after('color_name');
            }

            if (! Schema::hasColumn('order_items', 'variant_sku')) {
                $table->string('variant_sku', 100)->nullable()->after('size_name');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('order_items')) {
            return;
        }

        $foreignKeys = collect(Schema::getForeignKeys('order_items'))
            ->pluck('name')
            ->all();

        Schema::table('order_items', function (Blueprint $table) use ($foreignKeys): void {
            if (Schema::hasColumn('order_items', 'variant_id')) {
                $fkName = 'order_items_variant_id_foreign';
                if (in_array($fkName, $foreignKeys, true)) {
                    $table->dropForeign($fkName);
                }
                if (Schema::hasIndex('order_items', 'order_items_variant_idx')) {
                    $table->dropIndex('order_items_variant_idx');
                }
                $table->dropColumn('variant_id');
            }

            foreach (['variant_sku', 'size_name', 'color_name'] as $column) {
                if (Schema::hasColumn('order_items', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
