<?php

declare(strict_types=1);

namespace Database\Seeders\Fashion;

use App\Enums\Product\SizeType;
use App\Models\Color;
use App\Models\Size;
use Illuminate\Database\Seeder;

class AttributeSeeder extends Seeder
{
    /** Seed color swatches and size options across clothing, shoes, kids, and accessories. */
    public function run(): void
    {
        $colors = [
            ['name' => 'أبيض ناصع', 'hex' => '#FAF7F2', 'sort_order' => 1, 'is_active' => true],
            ['name' => 'أسود فحمي', 'hex' => '#262220', 'sort_order' => 2, 'is_active' => true],
            ['name' => 'بيج رملي', 'hex' => '#D9B98C', 'sort_order' => 3, 'is_active' => true],
            ['name' => 'تيراكوتا دافئ', 'hex' => '#B5502F', 'sort_order' => 4, 'is_active' => true],
            ['name' => 'زيتوني', 'hex' => '#5E6B3A', 'sort_order' => 5, 'is_active' => true],
            ['name' => 'عاجي', 'hex' => '#EFE7DA', 'sort_order' => 6, 'is_active' => true],
            ['name' => 'بني كاكاو', 'hex' => '#524944', 'sort_order' => 7, 'is_active' => true],
            ['name' => 'نبيتي داكن', 'hex' => '#7A2820', 'sort_order' => 8, 'is_active' => true],
        ];

        foreach ($colors as $color) {
            Color::updateOrCreate(
                ['name' => $color['name']],
                $color
            );
        }

        $sizes = [
            // Clothing sizes
            ['name' => 'XS', 'type' => SizeType::CLOTHING->value, 'sort_order' => 1, 'is_active' => true],
            ['name' => 'S', 'type' => SizeType::CLOTHING->value, 'sort_order' => 2, 'is_active' => true],
            ['name' => 'M', 'type' => SizeType::CLOTHING->value, 'sort_order' => 3, 'is_active' => true],
            ['name' => 'L', 'type' => SizeType::CLOTHING->value, 'sort_order' => 4, 'is_active' => true],
            ['name' => 'XL', 'type' => SizeType::CLOTHING->value, 'sort_order' => 5, 'is_active' => true],
            ['name' => 'XXL', 'type' => SizeType::CLOTHING->value, 'sort_order' => 6, 'is_active' => true],
            // Shoes sizes
            ['name' => '39', 'type' => SizeType::SHOES->value, 'sort_order' => 7, 'is_active' => true],
            ['name' => '40', 'type' => SizeType::SHOES->value, 'sort_order' => 8, 'is_active' => true],
            ['name' => '41', 'type' => SizeType::SHOES->value, 'sort_order' => 9, 'is_active' => true],
            ['name' => '42', 'type' => SizeType::SHOES->value, 'sort_order' => 10, 'is_active' => true],
            ['name' => '43', 'type' => SizeType::SHOES->value, 'sort_order' => 11, 'is_active' => true],
            ['name' => '44', 'type' => SizeType::SHOES->value, 'sort_order' => 12, 'is_active' => true],
            // Kids sizes
            ['name' => '4 سنوات', 'type' => SizeType::KIDS->value, 'sort_order' => 13, 'is_active' => true],
            ['name' => '6 سنوات', 'type' => SizeType::KIDS->value, 'sort_order' => 14, 'is_active' => true],
            ['name' => '8 سنوات', 'type' => SizeType::KIDS->value, 'sort_order' => 15, 'is_active' => true],
            ['name' => '10 سنوات', 'type' => SizeType::KIDS->value, 'sort_order' => 16, 'is_active' => true],
            // Accessories
            ['name' => 'مقاس موحد', 'type' => SizeType::ACCESSORIES->value, 'sort_order' => 17, 'is_active' => true],
        ];

        foreach ($sizes as $size) {
            Size::updateOrCreate(
                ['name' => $size['name'], 'type' => $size['type']],
                $size
            );
        }
    }
}
