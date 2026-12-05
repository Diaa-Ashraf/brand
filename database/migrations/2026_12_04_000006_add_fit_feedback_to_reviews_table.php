<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('reviews') && ! Schema::hasColumn('reviews', 'fit_feedback')) {
            Schema::table('reviews', function (Blueprint $table): void {
                $table->string('fit_feedback', 30)->nullable()->after('rating');
                $table->index('fit_feedback', 'reviews_fit_feedback_index');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('reviews') && Schema::hasColumn('reviews', 'fit_feedback')) {
            Schema::table('reviews', function (Blueprint $table): void {
                if (Schema::hasIndex('reviews', 'reviews_fit_feedback_index')) {
                    $table->dropIndex('reviews_fit_feedback_index');
                }
                $table->dropColumn('fit_feedback');
            });
        }
    }
};
