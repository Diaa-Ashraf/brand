<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('colors')) {
            Schema::create('colors', function (Blueprint $table): void {
                $table->id();
                $table->string('name');
                $table->string('hex', 7);
                $table->unsignedInteger('sort_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                $table->index(['is_active', 'sort_order']);
            });
        }

        if (! Schema::hasTable('sizes')) {
            Schema::create('sizes', function (Blueprint $table): void {
                $table->id();
                $table->string('name', 50);
                $table->string('type', 30)->default('clothing');
                $table->unsignedInteger('sort_order')->default(0);
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                $table->unique(['name', 'type']);
                $table->index(['type', 'is_active', 'sort_order']);
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('sizes');
        Schema::dropIfExists('colors');
    }
};
