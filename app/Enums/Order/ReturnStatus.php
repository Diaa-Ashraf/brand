<?php

declare(strict_types=1);

namespace App\Enums\Order;

enum ReturnStatus: string
{
    case PENDING = 'pending';
    case APPROVED = 'approved';
    case REJECTED = 'rejected';
    case RECEIVED = 'received';
    case COMPLETED = 'completed';

    public function label(): string
    {
        return match ($this) {
            self::PENDING => 'قيد المراجعة',
            self::APPROVED => 'تمت الموافقة',
            self::REJECTED => 'مرفوض',
            self::RECEIVED => 'تم استلام القطع',
            self::COMPLETED => 'مكتمل',
        };
    }

    public function badgeClass(): string
    {
        return match ($this) {
            self::PENDING => 'bg-accent-100 text-charcoal-heading border border-accent-300',
            self::APPROVED => 'bg-secondary-50 text-secondary-700 border border-secondary-200',
            self::REJECTED => 'bg-primary-50 text-primary-800 border border-primary-300',
            self::RECEIVED => 'bg-accent-50 text-charcoal-heading border border-accent-200',
            self::COMPLETED => 'bg-secondary-100 text-secondary-800 border border-secondary-300',
        };
    }

    /**
     * @return list<self>
     */
    public function allowedNext(): array
    {
        return match ($this) {
            self::PENDING => [self::APPROVED, self::REJECTED],
            self::APPROVED => [self::RECEIVED, self::REJECTED],
            self::RECEIVED => [self::COMPLETED],
            self::REJECTED, self::COMPLETED => [],
        };
    }

    public function canTransitionTo(self $next): bool
    {
        return $this === $next || in_array($next, $this->allowedNext(), true);
    }
}
