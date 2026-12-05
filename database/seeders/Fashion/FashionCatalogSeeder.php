<?php

declare(strict_types=1);

namespace Database\Seeders\Fashion;

use App\Enums\Product\Fit;
use App\Enums\Product\Gender;
use App\Enums\Product\SizeType;
use App\Models\Banner;
use App\Models\Branch;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Collection;
use App\Models\Color;
use App\Models\Coupon;
use App\Models\HeroCard;
use App\Models\Lookbook;
use App\Models\LookbookItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Section;
use App\Models\Size;
use App\Models\SizeGuide;
use App\Support\CacheVersion;
use Illuminate\Database\Seeder;

class FashionCatalogSeeder extends Seeder
{
    /** Seed fashion categories, products with Color x Size variants, collections, lookbooks, branches, and sample coupon. */
    public function run(): void
    {
        $menSection = Section::where('slug', 'men')->firstOrFail();
        $womenSection = Section::where('slug', 'women')->firstOrFail();
        $kidsSection = Section::where('slug', 'kids')->firstOrFail();
        $accSection = Section::where('slug', 'accessories')->firstOrFail();

        $generalGuide = SizeGuide::where('name', 'دليل مقاسات الملابس الكاجوال والكلاسيك')->first();
        $womenGuide = SizeGuide::where('name', 'دليل مقاسات الفساتين والبلوزات الحريمي')->first();
        $kidsGuide = SizeGuide::where('name', 'دليل مقاسات ملابس الأطفال')->first();

        $categoriesData = [
            [
                'slug' => 'men-shirts',
                'name' => 'قمصان رجالي',
                'description' => 'قمصان كتان وقطن مصري بقصات قياسية ومريحة.',
                'section_id' => $menSection->id,
                'size_guide_id' => $generalGuide?->id,
                'image' => 'assets/fashion/product-linen-shirt.png',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'slug' => 'men-pants',
                'name' => 'بناطيل وتشينو',
                'description' => 'بناطيل كتان وجينز مرن وتشينو عملي.',
                'section_id' => $menSection->id,
                'size_guide_id' => $generalGuide?->id,
                'image' => 'assets/fashion/product-chino-pants.png',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'slug' => 'women-dresses',
                'name' => 'فساتين وأطقم حريمي',
                'description' => 'فساتين ميدي وتصميمات نهارية ومسائية راقية.',
                'section_id' => $womenSection->id,
                'size_guide_id' => $womenGuide?->id,
                'image' => 'assets/fashion/product-midi-dress.png',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'slug' => 'women-blouses',
                'name' => 'بلوزات وبليزرات حريمي',
                'description' => 'بليزرات مفصلة وبلوزات خفيفة مناسبة للعمل والخروج.',
                'section_id' => $womenSection->id,
                'size_guide_id' => $womenGuide?->id,
                'image' => 'assets/fashion/product-linen-blazer.png',
                'sort_order' => 4,
                'is_active' => true,
            ],
            [
                'slug' => 'kids-sets',
                'name' => 'أطقم أطفال قطنية',
                'description' => 'أطقم وتيشيرتات أطفال من القطن الناعم.',
                'section_id' => $kidsSection->id,
                'size_guide_id' => $kidsGuide?->id,
                'image' => 'assets/fashion/product-kids-set.png',
                'sort_order' => 5,
                'is_active' => true,
            ],
            [
                'slug' => 'leather-accessories',
                'name' => 'إكسسوارات وحقائب',
                'description' => 'حقائب جلدية وأحزمة وساعات تكمل أناقة الإطلالة.',
                'section_id' => $accSection->id,
                'size_guide_id' => null,
                'image' => 'assets/fashion/product-leather-bag.png',
                'sort_order' => 6,
                'is_active' => true,
            ],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['slug']] = Category::updateOrCreate(
                ['slug' => $cat['slug']],
                $cat
            );
        }

        // Deactivate all non-fashion legacy categories and old non-fashion products
        Category::whereNotIn('slug', array_keys($categories))->update(['is_active' => false]);

        $brands = Brand::pluck('id', 'slug');
        $colors = Color::pluck('id', 'name');
        $sizes = Size::all()->keyBy(static fn (Size $size): string => $size->type->value.':'.$size->name);

        $productsSpec = [
            [
                'slug' => 'cairo-washed-linen-shirt',
                'sku' => 'SDM-MSH-001',
                'name' => 'قميص كتان مغسول بياقة ماندارين',
                'category' => 'men-shirts',
                'section_id' => $menSection->id,
                'brand_slug' => 'nour-line',
                'gender' => Gender::MEN->value,
                'fit' => Fit::RELAXED->value,
                'season' => 'صيف وخريف 2026',
                'material' => '100% كتان مصري طبيعي مغسول مسبقاً لعدم الانكماش',
                'care_instructions' => 'يُغسل بماء بارد مع ألوان مشابهة ويُجفف في الظل، يُكوى بالبخار على حرارة متوسطة.',
                'description' => 'قميص كتان خفيف بياقة ماندارين وأزرار صدف طبيعي، مناسب للإطلالات النهارية والمسائية.',
                'price' => 890.00,
                'discount_price' => 760.00,
                'image' => 'assets/fashion/product-linen-shirt.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['أبيض ناصع', 'بيج رملي', 'زيتوني'],
                'sizes' => ['M', 'L', 'XL'],
            ],
            [
                'slug' => 'mens-tailored-chino-trousers',
                'sku' => 'SDM-MPT-002',
                'name' => 'بنطلون تشينو بقصة متوازنة',
                'category' => 'men-pants',
                'section_id' => $menSection->id,
                'brand_slug' => 'sadeem-atelier',
                'gender' => Gender::MEN->value,
                'fit' => Fit::REGULAR->value,
                'season' => 'طوال العام',
                'material' => '97% قطن تويل ممشط، 3% إيلاستين لمرونة مريحة',
                'care_instructions' => 'يُغسل مقلوباً على درجة 30 مئوية ولا يُستخدم المبيض.',
                'description' => 'بنطلون تشينو يومي بقصة مريحة وسحّاب معدني متين يناسب القمصان والبليزر.',
                'price' => 980.00,
                'discount_price' => null,
                'image' => 'assets/fashion/product-chino-pants.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['بيج رملي', 'أسود فحمي', 'بني كاكاو'],
                'sizes' => ['M', 'L', 'XL', 'XXL'],
            ],
            [
                'slug' => 'atelier-textured-overshirt',
                'sku' => 'SDM-MJK-003',
                'name' => 'أوفرشيرت خريفي بخامة قطن سميك',
                'category' => 'men-shirts',
                'section_id' => $menSection->id,
                'brand_slug' => 'terra-wear',
                'gender' => Gender::MEN->value,
                'fit' => Fit::OVERSIZED->value,
                'season' => 'خريف وشتاء 2026',
                'material' => 'قطن جاباردين 310 جرام عالي المتانة',
                'care_instructions' => 'تنظيف لطيف بماء بارد وكيّ خفيف على الظهر.',
                'description' => 'قطعة طبقية أنيقة بجيبين على الصدر وقصة أوفرسايز مريحة فوق التيشيرت.',
                'price' => 1250.00,
                'discount_price' => 1090.00,
                'image' => 'assets/fashion/product-overshirt.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['زيتوني', 'تيراكوتا دافئ', 'أسود فحمي'],
                'sizes' => ['M', 'L', 'XL'],
            ],
            [
                'slug' => 'diva-pleated-midi-dress',
                'sku' => 'SDM-WDR-004',
                'name' => 'فستان ميدي بكسرات ناعمة وحزام خصر',
                'category' => 'women-dresses',
                'section_id' => $womenSection->id,
                'brand_slug' => 'olivia-studio',
                'gender' => Gender::WOMEN->value,
                'fit' => Fit::TAILORED->value,
                'season' => 'ربيع وصيف 2026',
                'material' => 'فيسكوز معالج مع بطانة قطنية خفيفة منسدلة',
                'care_instructions' => 'غسيل يدوي لطيف أو برنامج حرير بدون عصر قوي.',
                'description' => 'فستان ميدي عملي وراقي بحزام قابل للربط يبرز القوام بأسلوب هادئ وأنيق.',
                'price' => 1490.00,
                'discount_price' => 1290.00,
                'image' => 'assets/fashion/product-midi-dress.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['تيراكوتا دافئ', 'عاجي', 'نبيتي داكن'],
                'sizes' => ['XS', 'S', 'M', 'L'],
            ],
            [
                'slug' => 'womens-structured-linen-blazer',
                'sku' => 'SDM-WBL-005',
                'name' => 'بليزر كتان حريمي بقصة رسمية مريحة',
                'category' => 'women-blouses',
                'section_id' => $womenSection->id,
                'brand_slug' => 'sadeem-atelier',
                'gender' => Gender::WOMEN->value,
                'fit' => Fit::TAILORED->value,
                'season' => 'خريف 2026',
                'material' => '70% كتان، 30% قطن مبطن ببطانة مسامية',
                'care_instructions' => 'تنظيف جاف مفضل أو كيّ بالبخار.',
                'description' => 'بليزر مفصل بأكتاف متوازنة وبطانة ناعمة مثالي لاجتماعات العمل والإطلالات المسائية.',
                'price' => 1780.00,
                'discount_price' => null,
                'image' => 'assets/fashion/product-linen-blazer.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['عاجي', 'أسود فحمي', 'بني كاكاو'],
                'sizes' => ['S', 'M', 'L', 'XL'],
            ],
            [
                'slug' => 'womens-satin-cuff-blouse',
                'sku' => 'SDM-WTB-006',
                'name' => 'بلوزة حريمي بأكمام واسعة ولمسة حريرية',
                'category' => 'women-blouses',
                'section_id' => $womenSection->id,
                'brand_slug' => 'olivia-studio',
                'gender' => Gender::WOMEN->value,
                'fit' => Fit::RELAXED->value,
                'season' => 'طوال العام',
                'material' => 'كريب ساتان انسيابي عالي الكثافة',
                'care_instructions' => 'يُغسل يدوياً بماء بارد ويُعلق مباشرة بعد الغسيل.',
                'description' => 'بلوزة ناعمة الملمس بأزرار مخفية وأكمام واسعة قابلة للتنسيق مع البنطلون أو الجيبة.',
                'price' => 780.00,
                'discount_price' => 650.00,
                'image' => 'assets/fashion/product-satin-blouse.png',
                'featured' => true,
                'size_type' => SizeType::CLOTHING->value,
                'colors' => ['أبيض ناصع', 'بيج رملي', 'تيراكوتا دافئ'],
                'sizes' => ['S', 'M', 'L'],
            ],
            [
                'slug' => 'kids-organic-cotton-two-piece-set',
                'sku' => 'SDM-KDS-007',
                'name' => 'طقم أطفال قطن عضوي قطعتين',
                'category' => 'kids-sets',
                'section_id' => $kidsSection->id,
                'brand_slug' => 'sand-cotton',
                'gender' => Gender::KIDS->value,
                'fit' => Fit::REGULAR->value,
                'season' => 'صيف وخريف 2026',
                'material' => '100% قطن مصري عضوي ناعم على بشرة الأطفال',
                'care_instructions' => 'غسيل لطيف عند 40 درجة مئوية، قابل للتجفيف الآمن.',
                'description' => 'تيشيرت مطرز وشورت برباط مرن يمنحان الطفل حرية الحركة الكاملة.',
                'price' => 540.00,
                'discount_price' => 460.00,
                'image' => 'assets/fashion/product-kids-set.png',
                'featured' => true,
                'size_type' => SizeType::KIDS->value,
                'colors' => ['عاجي', 'زيتوني', 'تيراكوتا دافئ'],
                'sizes' => ['4 سنوات', '6 سنوات', '8 سنوات', '10 سنوات'],
            ],
            [
                'slug' => 'handmade-crossbody-leather-bag',
                'sku' => 'SDM-ACC-008',
                'name' => 'حقيبة جلد طبيعي كروس بودي',
                'category' => 'leather-accessories',
                'section_id' => $accSection->id,
                'brand_slug' => 'heraf-leather',
                'gender' => Gender::UNISEX->value,
                'fit' => Fit::REGULAR->value,
                'season' => 'طوال العام',
                'material' => 'جلد طبيعي معالج يدوي مع بطانة قماشية متينة',
                'care_instructions' => 'تُمسح بقطعة قماش جافة وتُحفظ في الكيس القماشي المرفق.',
                'description' => 'حقيبة عملية بأقسام منظمة وحزام كتف قابل للتعديل.',
                'price' => 1150.00,
                'discount_price' => null,
                'image' => 'assets/fashion/product-leather-bag.png',
                'featured' => true,
                'size_type' => SizeType::ACCESSORIES->value,
                'colors' => ['بني كاكاو', 'أسود فحمي'],
                'sizes' => ['مقاس موحد'],
            ],
        ];

        $seededProducts = [];
        foreach ($productsSpec as $idx => $spec) {
            $category = $categories[$spec['category']];
            $totalVariantsStock = count($spec['colors']) * count($spec['sizes']) * 8;

            $product = Product::withTrashed()->updateOrCreate(
                ['slug' => $spec['slug']],
                [
                    'sku' => $spec['sku'],
                    'name' => $spec['name'],
                    'description' => $spec['description'],
                    'keywords' => ['سَديم للأزياء', 'SADEEM', $category->name, $spec['season']],
                    'category_id' => $category->id,
                    'brand_id' => $brands[$spec['brand_slug']] ?? null,
                    'section_id' => $spec['section_id'],
                    'gender' => $spec['gender'],
                    'season' => $spec['season'],
                    'fit' => $spec['fit'],
                    'material' => $spec['material'],
                    'care_instructions' => $spec['care_instructions'],
                    'image' => $spec['image'],
                    'price' => $spec['price'],
                    'discount_price' => $spec['discount_price'],
                    'stock_quantity' => $totalVariantsStock,
                    'quantity' => $totalVariantsStock,
                    'featured' => $spec['featured'],
                    'is_active' => true,
                    'is_available' => true,
                    'sort_order' => $idx + 1,
                ]
            );
            if ($product->trashed()) {
                $product->restore();
            }

            // Upsert Color x Size variant matrix cleanly using composite SizeType + name key
            $computedStock = 0;
            foreach ($spec['colors'] as $cIndex => $colorName) {
                $colorId = $colors[$colorName] ?? null;
                if (! $colorId) {
                    continue;
                }

                foreach ($spec['sizes'] as $sIndex => $sizeName) {
                    $sizeModel = $sizes->get($spec['size_type'].':'.$sizeName);
                    if (! $sizeModel) {
                        continue;
                    }

                    $stock = 6 + (($cIndex + $sIndex) % 5);
                    $variantSku = $spec['sku'].'-C'.($cIndex + 1).'-S'.($sIndex + 1);

                    $variant = ProductVariant::withTrashed()->updateOrCreate(
                        [
                            'product_id' => $product->id,
                            'color_id' => $colorId,
                            'size_id' => $sizeModel->id,
                        ],
                        [
                            'sku' => $variantSku,
                            'price' => null,
                            'stock_quantity' => $stock,
                            'is_active' => true,
                        ]
                    );
                    if ($variant->trashed()) {
                        $variant->restore();
                    }
                    $computedStock += $stock;
                }
            }

            $product->update([
                'stock_quantity' => $computedStock,
                'quantity' => $computedStock,
                'is_available' => $computedStock > 0,
            ]);

            $seededProducts[$spec['slug']] = $product;
        }

        // Deactivate all legacy non-fashion products so only clean fashion SKUs stay live
        Product::whereNotIn('slug', array_keys($seededProducts))->update([
            'is_active' => false,
            'is_available' => false,
            'featured' => false,
        ]);

        // Seed Fashion Banners and deactivate legacy construction banners
        $activeBannerTitles = [
            'تفاصيل هادئة وأقمشة مصممة لترافق يومك بأناقة',
            'كولكشن الكتان والقطن الطبيعي للموسم الجديد',
        ];
        Banner::where(static function ($query) use ($activeBannerTitles): void {
            $query->whereNull('title')->orWhereNotIn('title', $activeBannerTitles);
        })->update(['status' => false]);

        Banner::updateOrCreate(
            ['title' => $activeBannerTitles[0]],
            [
                'description' => 'تشكيلة متكاملة من الأزياء الرجالية والحريمي والأطفال من سَديم بخامات قطنية وكتانية مختارة ودليل مقاسات دقيق.',
                'image' => 'assets/fashion/hero-editorial.png',
                'url' => '/shop',
                'position' => 'hero',
                'status' => true,
            ]
        );
        Banner::updateOrCreate(
            ['title' => $activeBannerTitles[1]],
            [
                'description' => 'إطلالات نهارية ومسائية متناغمة بألوان الرمال والتيراكوتا والزيتوني.',
                'image' => 'assets/fashion/collection-summer.png',
                'url' => '/collections',
                'position' => 'hero',
                'status' => true,
            ]
        );

        // Seed Fashion Hero Feature Cards
        $heroCardsSpec = [
            [
                'title' => 'تشكيلة الكتان',
                'subtitle' => 'قمصان وقطع صيفية مسامية',
                'image' => 'assets/fashion/product-linen-shirt.png',
                'url' => '/shop?section_id='.$menSection->id,
                'link_text' => 'استكشف الآن',
                'badge_text' => 'جديد الموسم',
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'إطلالات المساء',
                'subtitle' => 'فساتين ميدي وبليزرات راقية',
                'image' => 'assets/fashion/section-women.png',
                'url' => '/shop?section_id='.$womenSection->id,
                'link_text' => 'تصفح التشكيلة',
                'badge_text' => 'اختيار المحررين',
                'order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'أزياء الأطفال',
                'subtitle' => 'قطن عضوي لطيف وآمن',
                'image' => 'assets/fashion/section-kids.png',
                'url' => '/shop?section_id='.$kidsSection->id,
                'link_text' => 'تسوق للأطفال',
                'badge_text' => 'قطن 100%',
                'order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'الجلود اليدوية',
                'subtitle' => 'حقائب وإكسسوارات متقنة',
                'image' => 'assets/fashion/section-accessories.png',
                'url' => '/shop?section_id='.$accSection->id,
                'link_text' => 'اكتشف الإكسسوارات',
                'badge_text' => 'حرفي فاخر',
                'order' => 4,
                'is_active' => true,
            ],
        ];
        HeroCard::whereNotIn('title', array_column($heroCardsSpec, 'title'))->update(['is_active' => false]);
        foreach ($heroCardsSpec as $hc) {
            HeroCard::updateOrCreate(['title' => $hc['title']], $hc);
        }

        // Seed curated Fashion Collections
        $autumnCollection = Collection::withTrashed()->updateOrCreate(
            ['slug' => 'atelier-linen-essentials'],
            [
                'section_id' => $menSection->id,
                'name' => 'أساسيات الكتان الطبيعي',
                'season' => 'خريف 2026',
                'description' => 'مجموعة مختارة من القطع المصنوعة من الكتان والقطن المصري بألوان ترابية هادئة.',
                'image' => 'assets/fashion/collection-summer.png',
                'sort_order' => 1,
                'is_active' => true,
            ]
        );
        if ($autumnCollection->trashed()) {
            $autumnCollection->restore();
        }
        $autumnCollection->products()->sync([
            $seededProducts['cairo-washed-linen-shirt']->id => ['sort_order' => 1],
            $seededProducts['mens-tailored-chino-trousers']->id => ['sort_order' => 2],
            $seededProducts['atelier-textured-overshirt']->id => ['sort_order' => 3],
            $seededProducts['handmade-crossbody-leather-bag']->id => ['sort_order' => 4],
        ]);

        $womenCollection = Collection::withTrashed()->updateOrCreate(
            ['slug' => 'evening-tailored-edit'],
            [
                'section_id' => $womenSection->id,
                'name' => 'إطلالات الأتيليه الراقية',
                'season' => 'ربيع وصيف 2026',
                'description' => 'فساتين ميدي وبليزرات مفصلة تمنحك حضوراً مميزاً طوال اليوم.',
                'image' => 'assets/fashion/collection-evening.png',
                'sort_order' => 2,
                'is_active' => true,
            ]
        );
        if ($womenCollection->trashed()) {
            $womenCollection->restore();
        }
        $womenCollection->products()->sync([
            $seededProducts['diva-pleated-midi-dress']->id => ['sort_order' => 1],
            $seededProducts['womens-structured-linen-blazer']->id => ['sort_order' => 2],
            $seededProducts['womens-satin-cuff-blouse']->id => ['sort_order' => 3],
            $seededProducts['handmade-crossbody-leather-bag']->id => ['sort_order' => 4],
        ]);

        // Seed Lookbooks ("اشترِ اللوك كامل") with clickable hotspot percentages
        $menLookbook = Lookbook::withTrashed()->updateOrCreate(
            ['slug' => 'cairo-smart-casual-look'],
            [
                'collection_id' => $autumnCollection->id,
                'title' => 'إطلالة كاجوال أنيقة بالكتان',
                'subtitle' => 'تنسيق نهاري متكامل من قميص الكتان وبنطلون التشينو',
                'description' => 'اضغط على النقاط المضيئة لاكتشاف كل قطعة وإضافتها إلى سلتك بمقاسك ولونك المفضل.',
                'image' => 'assets/fashion/lookbook-city.png',
                'sort_order' => 1,
                'is_active' => true,
            ]
        );
        if ($menLookbook->trashed()) {
            $menLookbook->restore();
        }
        LookbookItem::updateOrCreate(
            ['lookbook_id' => $menLookbook->id, 'product_id' => $seededProducts['cairo-washed-linen-shirt']->id],
            ['x_percent' => 46.5, 'y_percent' => 34.0, 'note' => 'القميص الأساسي', 'sort_order' => 1]
        );
        LookbookItem::updateOrCreate(
            ['lookbook_id' => $menLookbook->id, 'product_id' => $seededProducts['mens-tailored-chino-trousers']->id],
            ['x_percent' => 52.0, 'y_percent' => 68.5, 'note' => 'البنطلون المتناسق', 'sort_order' => 2]
        );
        LookbookItem::updateOrCreate(
            ['lookbook_id' => $menLookbook->id, 'product_id' => $seededProducts['handmade-crossbody-leather-bag']->id],
            ['x_percent' => 33.0, 'y_percent' => 52.0, 'note' => 'حقيبة جلد طبيعي', 'sort_order' => 3]
        );

        $womenLookbook = Lookbook::withTrashed()->updateOrCreate(
            ['slug' => 'atelier-workwear-edit'],
            [
                'collection_id' => $womenCollection->id,
                'title' => 'إطلالة العمل الأنيقة',
                'subtitle' => 'بليزر كتان مع بلوزة حريرية مريحة',
                'description' => 'تنسيق مثالي لاجتماعات العمل والمناسبات النهارية الراقية.',
                'image' => 'assets/fashion/lookbook-evening.png',
                'sort_order' => 2,
                'is_active' => true,
            ]
        );
        if ($womenLookbook->trashed()) {
            $womenLookbook->restore();
        }
        LookbookItem::updateOrCreate(
            ['lookbook_id' => $womenLookbook->id, 'product_id' => $seededProducts['womens-structured-linen-blazer']->id],
            ['x_percent' => 48.0, 'y_percent' => 38.0, 'note' => 'البليزر الكتان', 'sort_order' => 1]
        );
        LookbookItem::updateOrCreate(
            ['lookbook_id' => $womenLookbook->id, 'product_id' => $seededProducts['womens-satin-cuff-blouse']->id],
            ['x_percent' => 53.5, 'y_percent' => 47.0, 'note' => 'البلوزة الداخلية', 'sort_order' => 2]
        );

        Collection::whereNotIn('slug', [$autumnCollection->slug, $womenCollection->slug])
            ->update(['is_active' => false]);
        Lookbook::whereNotIn('slug', [$menLookbook->slug, $womenLookbook->slug])
            ->update(['is_active' => false]);

        // Seed Storefront Branches & Fashion Welcome Coupon
        Branch::where('slug', 'horus-gardens')->update(['is_active' => false]);
        Branch::updateOrCreate(
            ['slug' => 'sadeem-gardens'],
            [
                'name' => 'سَديم للأزياء - المعرض الرئيسي',
                'address' => '٢٢ع حدائق الأهرام، الجيزة',
                'phone' => '01002527072',
                'whatsapp' => '201002527072',
                'working_hours' => null,
                'is_active' => true,
                'sort_order' => 1,
            ]
        );

        Coupon::where('code', 'HORUS15')->update(['is_active' => false]);
        Coupon::updateOrCreate(
            ['code' => 'SADEEM15'],
            [
                'title' => 'خصم ترحيبي 15% على تشكيلة سَديم',
                'description' => 'يسري على جميع قطع الأزياء للطلبات فوق 700 ج.م.',
                'type' => 'percentage',
                'value' => 15.00,
                'min_order_amount' => 700.00,
                'max_discount_amount' => 300.00,
                'usage_limit' => 500,
                'is_active' => true,
            ]
        );

        CacheVersion::bump(
            'settings',
            'banners',
            'hero_cards',
            'categories',
            'products',
            'catalog',
            'sections',
            'brands',
            'collections',
            'lookbooks',
            'deals',
            'branches'
        );
    }
}
