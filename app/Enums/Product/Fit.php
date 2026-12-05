<?php

declare(strict_types=1);

namespace App\Enums\Product;

enum Fit: string
{
    case REGULAR = 'regular';
    case SLIM = 'slim';
    case OVERSIZED = 'oversized';
    case RELAXED = 'relaxed';
    case TAILORED = 'tailored';

    public function label(): string
    {
        return match ($this) {
            self::REGULAR => 'قصة قياسية (Regular)',
            self::SLIM => 'قصة ضيقة (Slim)',
            self::OVERSIZED => 'قصة واسعة (Oversized)',
            self::RELAXED => 'قصة مريحة (Relaxed)',
            self::TAILORED => 'قصة مفصلة (Tailored)',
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
