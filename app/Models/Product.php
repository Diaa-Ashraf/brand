<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\Product\Fit;
use App\Enums\Product\Gender;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected static function booted(): void
    {
        static::deleting(function (Product $product): void {
            if ($product->isForceDeleting()) {
                $product->deals()->delete();
                $product->reviews()->delete();
                $product->wishlistItems()->delete();
                $product->images()->each(static function (ProductImage $image): void {
                    $image->delete();
                });
                $product->bundles()->detach();
                $product->variants()->withTrashed()->forceDelete();

                return;
            }

            $product->deals()->delete();
            $product->reviews()->delete();
            $product->wishlistItems()->delete();
            $product->bundles()->detach();
            $product->variants()->delete();
        });

        static::saved(static function (): void {
            self::$resolvedImageUrls = [];
        });

        static::deleted(static function (): void {
            self::$resolvedImageUrls = [];
        });

        static::restoring(function (Product $product): void {
            self::$resolvedImageUrls = [];
            $product->variants()->withTrashed()->restore();
        });
    }

    protected $fillable = [
        'name',
        'sku',
        'description',
        'keywords',
        'category_id',
        'brand_id',
        'section_id',
        'gender',
        'season',
        'fit',
        'material',
        'care_instructions',
        'image',
        'quantity',
        'stock_quantity',
        'price',
        'discount_price',
        'slug',
        'featured',
        'is_weighted',
        'unit_type',
        'is_active',
        'is_available',
        'sort_order',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'keywords' => 'array',
        'brand_id' => 'integer',
        'section_id' => 'integer',
        'price' => 'decimal:2',
        'discount_price' => 'decimal:2',
        'featured' => 'boolean',
        'is_weighted' => 'boolean',
        'is_active' => 'boolean',
        'is_available' => 'boolean',
        'quantity' => 'integer',
        'stock_quantity' => 'integer',
        'sort_order' => 'integer',
    ];

    protected $appends = ['image_url', 'final_price', 'has_discount', 'discount_percentage'];

    /** @var array<string, string> */
    private static array $resolvedImageUrls = [];

    public function getImageUrlAttribute(): ?string
    {
        if (! array_key_exists('image', $this->attributes) || ! $this->attributes['image']) {
            return null;
        }

        $image = (string) $this->attributes['image'];

        if ($image === 'default.jpg') {
            return asset('assets/site/img/horus-product-placeholder.svg');
        }

        if (str_starts_with($image, 'http://') || str_starts_with($image, 'https://') || str_starts_with($image, '//')) {
            return $image;
        }

        if (str_starts_with($image, '/storage/') || str_starts_with($image, 'storage/')) {
            return asset(ltrim($image, '/'));
        }

        if (str_starts_with($image, 'assets/') || str_starts_with($image, '/assets/')) {
            return asset(ltrim($image, '/'));
        }

        if (isset(self::$resolvedImageUrls[$image])) {
            return self::$resolvedImageUrls[$image];
        }

        if (is_file(public_path($image))) {
            return self::$resolvedImageUrls[$image] = asset(ltrim($image, '/'));
        }

        if (is_file(storage_path("app/public/products/{$image}"))) {
            return self::$resolvedImageUrls[$image] = asset("storage/products/{$image}");
        }

        if (is_file(storage_path("app/public/{$image}"))) {
            return self::$resolvedImageUrls[$image] = asset('storage/'.ltrim($image, '/'));
        }

        return self::$resolvedImageUrls[$image] = asset('assets/site/img/horus-product-placeholder.svg');
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function brand(): BelongsTo
    {
        return $this->belongsTo(Brand::class);
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function activeVariants(): HasMany
    {
        return $this->hasMany(ProductVariant::class)->where('is_active', true);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function wishlistItems(): HasMany
    {
        return $this->hasMany(WishlistItem::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order', 'asc');
    }

    public function deals(): HasMany
    {
        return $this->hasMany(Deal::class);
    }

    public function activeDeal(): \Illuminate\Database\Eloquent\Relations\HasOne
    {
        return $this->hasOne(Deal::class)
            ->where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('starts_at')->orWhere('starts_at', '<=', now());
            })
            ->where(function ($q) {
                $q->whereNull('ends_at')->orWhere('ends_at', '>=', now());
            })
            ->latest('id');
    }

    public function bundles(): BelongsToMany
    {
        return $this->belongsToMany(Bundle::class, 'bundle_products')
            ->withPivot('quantity')
            ->withTimestamps();
    }

    public function collections(): BelongsToMany
    {
        return $this->belongsToMany(Collection::class, 'collection_product')
            ->withPivot('sort_order');
    }

    public function lookbookItems(): HasMany
    {
        return $this->hasMany(LookbookItem::class);
    }

    // Scopes
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('featured', true)->where('is_active', true);
    }

    public function scopeInStock(Builder $query): Builder
    {
        return $query->where('is_available', true)
            ->where(function ($q) {
                $q->where('stock_quantity', '>', 0)
                    ->orWhere('quantity', '>', 0);
            });
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order', 'asc')->orderBy('created_at', 'desc');
    }

    // Accessors
    public function getHasDiscountAttribute(): bool
    {
        $price = array_key_exists('price', $this->attributes) ? (float) ($this->attributes['price'] ?? 0) : 0.0;
        $discountPrice = array_key_exists('discount_price', $this->attributes) ? $this->attributes['discount_price'] : null;

        if ($discountPrice !== null && (float) $discountPrice > 0 && (float) $discountPrice < $price) {
            return true;
        }

        if ($this->relationLoaded('deals')) {
            $activeDeal = $this->deals->first(fn ($d) => $d->is_valid);

            return ! is_null($activeDeal);
        }

        return $this->deals()->active()->exists();
    }

    public function getFinalPriceAttribute(): float
    {
        $price = array_key_exists('price', $this->attributes) ? (float) ($this->attributes['price'] ?? 0) : 0.0;
        $discountPrice = array_key_exists('discount_price', $this->attributes) ? $this->attributes['discount_price'] : null;

        if ($discountPrice !== null && (float) $discountPrice > 0 && (float) $discountPrice < $price) {
            return (float) $discountPrice;
        }

        if ($this->relationLoaded('deals')) {
            $activeDeal = $this->deals->first(fn ($d) => $d->is_valid);
            if ($activeDeal) {
                return (float) $activeDeal->deal_price;
            }
        } else {
            $activeDeal = $this->deals()->active()->first();
            if ($activeDeal) {
                return (float) $activeDeal->deal_price;
            }
        }

        return $price;
    }

    public function getDiscountPercentageAttribute(): int
    {
        $price = array_key_exists('price', $this->attributes) ? (float) ($this->attributes['price'] ?? 0) : 0.0;

        if (! $this->has_discount || $price <= 0) {
            return 0;
        }

        return (int) round((($price - $this->final_price) / $price) * 100);
    }

    public function getFormattedPriceAttribute(): string
    {
        $price = array_key_exists('price', $this->attributes) ? (float) ($this->attributes['price'] ?? 0) : 0.0;

        if ($price <= 0) {
            return 'السعر عند الاستفسار';
        }

        return number_format($price, 2).' ج.م';
    }

    public function getFormattedFinalPriceAttribute(): string
    {
        if ($this->final_price <= 0) {
            return 'السعر عند الاستفسار';
        }

        return number_format($this->final_price, 2).' ج.م';
    }

    public function getAvailableStockAttribute(): int
    {
        if ($this->relationLoaded('variants') && $this->variants->isNotEmpty()) {
            return (int) $this->variants->where('is_active', true)->sum('stock_quantity');
        }

        $stockQuantity = array_key_exists('stock_quantity', $this->attributes) ? (int) ($this->attributes['stock_quantity'] ?? 0) : 0;
        $quantity = array_key_exists('quantity', $this->attributes) ? (int) ($this->attributes['quantity'] ?? 0) : 0;

        return max($stockQuantity, $quantity);
    }

    public function getGenderEnumAttribute(): ?Gender
    {
        if (! array_key_exists('gender', $this->attributes) || ! $this->attributes['gender']) {
            return null;
        }

        return Gender::tryFrom((string) $this->attributes['gender']);
    }

    public function getFitEnumAttribute(): ?Fit
    {
        if (! array_key_exists('fit', $this->attributes) || ! $this->attributes['fit']) {
            return null;
        }

        return Fit::tryFrom((string) $this->attributes['fit']);
    }

    public function getGenderLabelAttribute(): ?string
    {
        if (! array_key_exists('gender', $this->attributes) || ! $this->attributes['gender']) {
            return null;
        }

        return $this->gender_enum?->label() ?? (string) $this->attributes['gender'];
    }

    public function getFitLabelAttribute(): ?string
    {
        if (! array_key_exists('fit', $this->attributes) || ! $this->attributes['fit']) {
            return null;
        }

        return $this->fit_enum?->label() ?? (string) $this->attributes['fit'];
    }
}
