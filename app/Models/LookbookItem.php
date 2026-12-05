<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class LookbookItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'lookbook_id',
        'product_id',
        'x_percent',
        'y_percent',
        'note',
        'sort_order',
    ];

    protected $casts = [
        'lookbook_id' => 'integer',
        'product_id' => 'integer',
        'x_percent' => 'float',
        'y_percent' => 'float',
        'sort_order' => 'integer',
    ];

    public function lookbook(): BelongsTo
    {
        return $this->belongsTo(Lookbook::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
