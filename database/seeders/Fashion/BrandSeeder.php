<?php

declare(strict_types=1);

namespace Database\Seeders\Fashion;

use App\Models\Brand;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /** Seed fashion partner and in-house Atelier brands. */
    public function run(): void
    {
        $brands = [
            [
                'name' => 'حورس أتيليه',
                'slug' => 'horus-atelier',
                'description' => 'الخط الرئيسي للملابس المصممة بخامات قطن وكتان مصري طبيعي.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => 'https://horus-fashion.test',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'كتان القاهرة',
                'slug' => 'cairo-linen',
                'description' => 'تشكيلات صيفية وخريفية خفيفة تعتمد على الكتان المغسول.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => null,
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'نيل ستوديو',
                'slug' => 'nile-studio',
                'description' => 'تصاميم كاجوال عصرية بقصات مريحة مناسبة للاستخدام اليومي.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => null,
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'ديفا مود',
                'slug' => 'diva-mode',
                'description' => 'فساتين وأطقم نسائية راقية للمناسبات والعمل.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => null,
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'name' => 'خطوة كلاسيك',
                'slug' => 'khatwa-classic',
                'description' => 'أحذية وإكسسوارات جلدية مصممة يدوياً.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => null,
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'ليتل لووم',
                'slug' => 'little-loom',
                'description' => 'ملابس أطفال من القطن العضوي بألوان دافئة ومريحة.',
                'logo' => 'assets/site/img/horus-mark.png',
                'website' => null,
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        foreach ($brands as $brand) {
            $record = Brand::withTrashed()->updateOrCreate(
                ['slug' => $brand['slug']],
                $brand
            );

            if ($record->trashed()) {
                $record->restore();
            }
        }
    }
}
