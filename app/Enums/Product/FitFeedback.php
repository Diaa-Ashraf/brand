<?php

declare(strict_types=1);

namespace App\Enums\Product;

enum FitFeedback: string
{
    case RUNS_SMALL = 'runs_small';
    case TRUE_TO_SIZE = 'true_to_size';
    case RUNS_LARGE = 'runs_large';

    public function label(): string
    {
        return match ($this) {
            self::RUNS_SMALL => 'أصغر من المقاس المعتاد',
            self::TRUE_TO_SIZE => 'المقاس مظبوط تماماً',
            self::RUNS_LARGE => 'أكبر من المقاس المعتاد',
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
