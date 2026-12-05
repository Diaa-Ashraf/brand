<?php

declare(strict_types=1);

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RoleAndPermissionSeeder::class,
            SettingsSeeder::class,
            AdminUserSeeder::class,
            Fashion\SectionSeeder::class,
            Fashion\BrandSeeder::class,
            Fashion\AttributeSeeder::class,
            Fashion\SizeGuideSeeder::class,
            Fashion\FashionCatalogSeeder::class,
        ]);
    }
}
