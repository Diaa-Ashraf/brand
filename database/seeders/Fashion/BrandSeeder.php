<?php

declare(strict_types=1);

namespace Database\Seeders\Fashion;

use App\Models\Brand;
use App\Support\CacheVersion;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /** Seed fashion partner and in-house Atelier brands. */
    public function run(): void
    {
        $brands = [
            [
                'name' => 'سَديم أتيليه',
                'slug' => 'sadeem-atelier',
                'description' => 'الخط الرئيسي للملابس المصممة بخامات قطن وكتان مصري طبيعي.',
                'logo' => 'assets/fashion/section-men.png',
                'website' => 'https://sadeem-atelier.com',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'name' => 'نُور لاين',
                'slug' => 'nour-line',
                'description' => 'تشكيلات صيفية وخريفية خفيفة تعتمد على الكتان المغسول.',
                'logo' => 'assets/fashion/product-linen-shirt.png',
                'website' => null,
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'name' => 'تيرّا وير',
                'slug' => 'terra-wear',
                'description' => 'تصاميم كاجوال عصرية بقصات مريحة مناسبة للاستخدام اليومي.',
                'logo' => 'assets/fashion/product-overshirt.png',
                'website' => null,
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'name' => 'أوليفيا ستوديو',
                'slug' => 'olivia-studio',
                'description' => 'فساتين وأطقم نسائية راقية للمناسبات والعمل.',
                'logo' => 'assets/fashion/product-midi-dress.png',
                'website' => null,
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'name' => 'ساند آند كوتون',
                'slug' => 'sand-cotton',
                'description' => 'ملابس أطفال من القطن العضوي بألوان دافئة ومريحة.',
                'logo' => 'assets/fashion/product-kids-set.png',
                'website' => null,
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'name' => 'حِرف للجلود',
                'slug' => 'heraf-leather',
                'description' => 'حقائب وإكسسوارات جلدية مصممة يدوياً.',
                'logo' => 'assets/fashion/product-leather-bag.png',
                'website' => null,
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        $keptSlugs = [];
        foreach ($brands as $brand) {
            $keptSlugs[] = $brand['slug'];
            $record = Brand::withTrashed()->updateOrCreate(
                ['slug' => $brand['slug']],
                $brand
            );

            if ($record->trashed()) {
                $record->restore();
            }
        }

        Brand::whereNotIn('slug', $keptSlugs)->update(['is_active' => false]);

        CacheVersion::bump('brands', 'products', 'deals', 'collections', 'lookbooks', 'catalog');
    }
}
