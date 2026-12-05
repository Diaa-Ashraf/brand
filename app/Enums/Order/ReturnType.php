<?php

declare(strict_types=1);

namespace App\Enums\Order;

enum ReturnType: string
{
    case RETURN = 'return';
    case EXCHANGE = 'exchange';

    public function label(): string
    {
        return match ($this) {
            self::RETURN => 'استرجاع واسترداد المبلغ',
            self::EXCHANGE => 'استبدال مقاس أو لون',
        };
    }
}
