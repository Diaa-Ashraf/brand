<?php

declare(strict_types=1);

namespace App\Enums\Product;

enum Gender: string
{
    case MEN = 'men';
    case WOMEN = 'women';
    case KIDS = 'kids';
    case UNISEX = 'unisex';

    public function label(): string
    {
        return match ($this) {
            self::MEN => 'رجالي',
            self::WOMEN => 'حريمي',
            self::KIDS => 'أطفال',
            self::UNISEX => 'للجنسين',
        };
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }

    /**
     * @return array<string, string>
     */
    public static function options(): array
    {
        $options = [];
        foreach (self::cases() as $case) {
            $options[$case->value] = $case->label();
        }

        return $options;
    }
}
