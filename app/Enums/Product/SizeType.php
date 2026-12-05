<?php

declare(strict_types=1);

namespace App\Enums\Product;

enum SizeType: string
{
    case CLOTHING = 'clothing';
    case SHOES = 'shoes';
    case KIDS = 'kids';
    case ACCESSORIES = 'accessories';

    public function label(): string
    {
        return match ($this) {
            self::CLOTHING => 'ملابس (XS - 3XL)',
            self::SHOES => 'أحذية (أرقام)',
            self::KIDS => 'أطفال (بالسن / الطول)',
            self::ACCESSORIES => 'إكسسوارات (مقاس موحد)',
        };
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
