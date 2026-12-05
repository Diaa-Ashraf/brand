<?php

declare(strict_types=1);

use App\Enums\Product\SizeType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table): void {
            if (! Schema::hasColumn('products', 'sku')) {
                $table->string('sku')->nullable()->after('name');
            }
            if (! Schema::hasColumn('products', 'brand_id')) {
                $table->foreignId('brand_id')->nullable()->after('category_id')->constrained('brands')->nullOnDelete();
            }
            if (! Schema::hasColumn('products', 'section_id')) {
                $table->foreignId('section_id')->nullable()->after('brand_id')->constrained('sections')->nullOnDelete();
            }
            if (! Schema::hasColumn('products', 'gender')) {
                $table->string('gender', 32)->nullable()->after('section_id');
            }
            if (! Schema::hasColumn('products', 'season')) {
                $table->string('season', 64)->nullable()->after('gender');
            }
            if (! Schema::hasColumn('products', 'fit')) {
                $table->string('fit', 64)->nullable()->after('season');
            }
            if (! Schema::hasColumn('products', 'material')) {
                $table->string('material', 255)->nullable()->after('fit');
            }
            if (! Schema::hasColumn('products', 'care_instructions')) {
                $table->text('care_instructions')->nullable()->after('material');
            }
        });

        Schema::table('products', function (Blueprint $table): void {
            if (! Schema::hasIndex('products', 'products_sku_index')) {
                $table->index('sku');
            }
            if (! Schema::hasIndex('products', 'products_gender_index')) {
                $table->index('gender');
            }
            if (! Schema::hasIndex('products', 'products_season_index')) {
                $table->index('season');
            }
            if (! Schema::hasIndex('products', 'products_fit_index')) {
                $table->index('fit');
            }
            if (! Schema::hasIndex('products', 'products_price_index')) {
                $table->index('price');
            }
            if (! Schema::hasIndex('products', 'products_created_at_index')) {
                $table->index('created_at');
            }
        });

        if (! Schema::hasTable('product_variants')) {
            Schema::create('product_variants', function (Blueprint $table): void {
                $table->id();
                $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
                $table->foreignId('color_id')->nullable()->constrained('colors')->nullOnDelete();
                $table->foreignId('size_id')->nullable()->constrained('sizes')->nullOnDelete();
                $table->string('sku')->unique();
                $table->string('barcode')->nullable()->unique();
                $table->decimal('price', 10, 2)->nullable();
                $table->integer('stock_quantity')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();
                $table->softDeletes();

                $table->unique(['product_id', 'color_id', 'size_id'], 'product_variants_product_color_size_unique');
                $table->index('is_active');
                $table->index('stock_quantity');
            });
        } else {
            Schema::table('product_variants', function (Blueprint $table): void {
                if (! Schema::hasColumn('product_variants', 'color_id')) {
                    $table->foreignId('color_id')->nullable()->after('product_id')->constrained('colors')->nullOnDelete();
                }
                if (! Schema::hasColumn('product_variants', 'size_id')) {
                    $table->foreignId('size_id')->nullable()->after('color_id')->constrained('sizes')->nullOnDelete();
                }
            });

            Schema::table('product_variants', function (Blueprint $table): void {
                if (! Schema::hasIndex('product_variants', 'product_variants_product_color_size_unique')) {
                    $table->unique(['product_id', 'color_id', 'size_id'], 'product_variants_product_color_size_unique');
                }
                if (! Schema::hasIndex('product_variants', 'product_variants_stock_quantity_index')) {
                    $table->index('stock_quantity');
                }
            });
        }

        if (! Schema::hasColumn('product_images', 'color_id')) {
            Schema::table('product_images', function (Blueprint $table): void {
                $table->foreignId('color_id')->nullable()->after('product_id')->constrained('colors')->nullOnDelete();
                $table->index(['product_id', 'color_id'], 'product_images_product_color_index');
            });
        } elseif (! Schema::hasIndex('product_images', 'product_images_product_color_index')) {
            Schema::table('product_images', function (Blueprint $table): void {
                $table->index(['product_id', 'color_id'], 'product_images_product_color_index');
            });
        }

        $this->normalizeLegacyProductAttributes();
        $this->seedDefaultVariantsForLegacyProducts();
    }

    public function down(): void
    {
        if (Schema::hasTable('product_images') && Schema::hasColumn('product_images', 'color_id')) {
            $hasColorFk = $this->hasForeignKey('product_images', 'product_images_color_id_foreign');

            Schema::table('product_images', function (Blueprint $table) use ($hasColorFk): void {
                if ($hasColorFk) {
                    $table->dropForeign(['color_id']);
                }
                if (Schema::hasIndex('product_images', 'product_images_product_color_index')) {
                    if (! Schema::hasIndex('product_images', ['product_id']) && ! Schema::hasIndex('product_images', 'product_images_product_id_index')) {
                        $table->index('product_id', 'product_images_product_id_index');
                    }
                    $table->dropIndex('product_images_product_color_index');
                }
                $table->dropColumn('color_id');
            });
        }

        Schema::dropIfExists('product_variants');

        if (Schema::hasTable('products')) {
            $hasBrandFk = $this->hasForeignKey('products', 'products_brand_id_foreign');
            $hasSectionFk = $this->hasForeignKey('products', 'products_section_id_foreign');

            Schema::table('products', function (Blueprint $table) use ($hasBrandFk, $hasSectionFk): void {
                if ($hasBrandFk) {
                    $table->dropForeign(['brand_id']);
                }
                if ($hasSectionFk) {
                    $table->dropForeign(['section_id']);
                }

                foreach ([
                    'products_sku_index',
                    'products_gender_index',
                    'products_season_index',
                    'products_fit_index',
                    'products_price_index',
                    'products_created_at_index',
                ] as $indexName) {
                    if (Schema::hasIndex('products', $indexName)) {
                        $table->dropIndex($indexName);
                    }
                }

                $columnsToDrop = array_values(array_filter([
                    'sku',
                    'brand_id',
                    'section_id',
                    'gender',
                    'season',
                    'fit',
                    'material',
                    'care_instructions',
                ], static fn (string $column): bool => Schema::hasColumn('products', $column)));

                if ($columnsToDrop !== []) {
                    $table->dropColumn($columnsToDrop);
                }
            });
        }
    }

    private function hasForeignKey(string $table, string $foreignKeyName): bool
    {
        foreach (Schema::getForeignKeys($table) as $foreignKey) {
            if (($foreignKey['name'] ?? null) === $foreignKeyName) {
                return true;
            }
        }

        return false;
    }

    private function normalizeLegacyProductAttributes(): void
    {
        if (Schema::hasColumn('products', 'gender')) {
            DB::table('products')->where('gender', '')->update(['gender' => null]);
        }

        if (Schema::hasColumn('products', 'fit')) {
            DB::table('products')->where('fit', '')->update(['fit' => null]);
        }
    }

    private function seedDefaultVariantsForLegacyProducts(): void
    {
        $productsWithoutVariants = DB::table('products')
            ->whereNull('deleted_at')
            ->whereNotExists(function ($query): void {
                $query->select(DB::raw(1))
                    ->from('product_variants')
                    ->whereColumn('product_variants.product_id', 'products.id');
            })
            ->orderBy('id')
            ->get(['id', 'stock_quantity', 'quantity', 'is_active']);

        if ($productsWithoutVariants->isEmpty()) {
            return;
        }

        $now = now();
        $sizeId = DB::table('sizes')
            ->where('name', 'مقاس واحد')
            ->where('type', SizeType::CLOTHING->value)
            ->value('id');

        if (! $sizeId) {
            $sizeId = DB::table('sizes')->insertGetId([
                'name' => 'مقاس واحد',
                'type' => SizeType::CLOTHING->value,
                'sort_order' => 999,
                'is_active' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ($productsWithoutVariants as $product) {
            $baseSku = 'PRD-'.$product->id.'-OS';
            $sku = $baseSku;
            $suffix = 1;

            while (DB::table('product_variants')->where('sku', $sku)->exists()) {
                $sku = $baseSku.'-'.$suffix;
                $suffix++;
            }

            DB::table('product_variants')->insert([
                'product_id' => $product->id,
                'color_id' => null,
                'size_id' => $sizeId,
                'sku' => $sku,
                'barcode' => null,
                'price' => null,
                'stock_quantity' => max((int) $product->stock_quantity, (int) $product->quantity, 0),
                'is_active' => (bool) $product->is_active,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }
};
