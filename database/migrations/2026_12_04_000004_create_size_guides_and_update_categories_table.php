<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('size_guides')) {
            Schema::create('size_guides', function (Blueprint $table): void {
                $table->id();
                $table->string('name');
                $table->json('table');
                $table->text('notes')->nullable();
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                $table->index('is_active');
            });
        }

        Schema::table('categories', function (Blueprint $table): void {
            if (! Schema::hasColumn('categories', 'parent_id')) {
                $table->foreignId('parent_id')
                    ->nullable()
                    ->after('id')
                    ->constrained('categories')
                    ->nullOnDelete();
                $table->index('parent_id');
            }

            if (! Schema::hasColumn('categories', 'section_id')) {
                $table->foreignId('section_id')
                    ->nullable()
                    ->after('parent_id')
                    ->constrained('sections')
                    ->nullOnDelete();
                $table->index('section_id');
            }

            if (! Schema::hasColumn('categories', 'size_guide_id')) {
                $table->foreignId('size_guide_id')
                    ->nullable()
                    ->after('section_id')
                    ->constrained('size_guides')
                    ->nullOnDelete();
                $table->index('size_guide_id');
            }

            if (! Schema::hasColumn('categories', 'sort_order')) {
                $table->unsignedInteger('sort_order')->default(0)->after('slug');
            }

            if (! Schema::hasColumn('categories', 'is_active')) {
                $table->boolean('is_active')->default(true)->after('sort_order');
                $table->index(['is_active', 'sort_order']);
            }
        });
    }

    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table): void {
            if (Schema::hasColumn('categories', 'size_guide_id')) {
                $table->dropForeign(['size_guide_id']);
                $table->dropIndex(['size_guide_id']);
                $table->dropColumn('size_guide_id');
            }

            if (Schema::hasColumn('categories', 'section_id')) {
                $table->dropForeign(['section_id']);
                $table->dropIndex(['section_id']);
                $table->dropColumn('section_id');
            }

            if (Schema::hasColumn('categories', 'parent_id')) {
                $table->dropForeign(['parent_id']);
                if (Schema::hasIndex('categories', ['parent_id'])) {
                    $table->dropIndex(['parent_id']);
                }
                $table->dropColumn('parent_id');
            }

            if (Schema::hasColumn('categories', 'is_active') && Schema::hasColumn('categories', 'sort_order')) {
                if (Schema::hasIndex('categories', ['is_active', 'sort_order'])) {
                    $table->dropIndex(['is_active', 'sort_order']);
                }
            }

            if (Schema::hasColumn('categories', 'is_active')) {
                $table->dropColumn('is_active');
            }

            if (Schema::hasColumn('categories', 'sort_order')) {
                $table->dropColumn('sort_order');
            }
        });

        Schema::dropIfExists('size_guides');
    }
};
