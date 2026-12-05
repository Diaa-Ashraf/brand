<?php

declare(strict_types=1);

namespace Database\Seeders\Fashion;

use App\Models\Section;
use Illuminate\Database\Seeder;

class SectionSeeder extends Seeder
{
    /** Seed primary storefront fashion sections. */
    public function run(): void
    {
        $sections = [
            [
                'name' => 'رجالي',
                'slug' => 'men',
                'description' => 'أزياء رجالي عملية وكلاسيكية من الكتان والقطن المصري الفاخر.',
                'image' => 'assets/site/img/categories/cat-1.jpg',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'حريمي',
                'slug' => 'women',
                'description' => 'إطلالات نسائية أنيقة وفساتين وبلوزات مصممة بعناية.',
                'image' => 'assets/site/img/categories/cat-2.jpg',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'أطفال',
                'slug' => 'kids',
                'description' => 'ملابس أطفال مريحة بخامات لطيفة تتحمل الحركة اليومية.',
                'image' => 'assets/site/img/categories/cat-3.jpg',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'إكسسوارات',
                'slug' => 'accessories',
                'description' => 'إكسسوارات وحقائب جلدية وساعات تكمل أناقة كل إطلالة.',
                'image' => 'assets/site/img/categories/cat-4.jpg',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($sections as $section) {
            Section::updateOrCreate(
                ['slug' => $section['slug']],
                $section
            );
        }
    }
}
