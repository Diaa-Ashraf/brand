<?php

declare(strict_types=1);

namespace App\Services\Admin\Section;

use App\Helpers\StorageHelper;
use App\Models\Section;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class SectionService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'sections',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                return Section::select(['id', 'name', 'slug', 'description', 'image', 'sort_order', 'is_active', 'created_at'])
                    ->when($search !== '', static function ($query) use ($search): void {
                        $query->where(static function ($q) use ($search): void {
                            $q->where('name', 'like', "%{$search}%")
                                ->orWhere('slug', 'like', "%{$search}%");
                        });
                    })
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActive(): Collection
    {
        return CacheVersion::remember('sections', 'active_list', [], 3600, static function (): Collection {
            return Section::select(['id', 'name', 'slug', 'image', 'sort_order'])
                ->active()
                ->ordered()
                ->get();
        });
    }

    public function find(int $id): Section
    {
        return Section::select(['id', 'name', 'slug', 'description', 'image', 'sort_order', 'is_active'])
            ->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data, ?UploadedFile $image = null): Section
    {
        return DB::transaction(function () use ($data, $image): Section {
            $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name']);
            $data['is_active'] = (bool) ($data['is_active'] ?? true);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            if ($image !== null) {
                $data['image'] = StorageHelper::upload($image, 'sections');
            }

            return Section::create($data);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Section $section, array $data, ?UploadedFile $image = null): Section
    {
        return DB::transaction(function () use ($section, $data, $image): Section {
            $data['slug'] = $this->generateUniqueSlug($data['slug'] ?? $data['name'], $section->id);
            $data['is_active'] = (bool) ($data['is_active'] ?? $section->is_active);
            $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

            if ($image !== null) {
                $data['image'] = StorageHelper::replace($image, $section->image, 'sections');
            }

            $section->update($data);

            return $section->fresh();
        });
    }

    public function delete(Section $section): bool
    {
        return DB::transaction(static function () use ($section): bool {
            $imagePath = $section->image;
            $deleted = (bool) $section->delete();

            if ($deleted && $imagePath) {
                DB::afterCommit(static fn () => StorageHelper::delete($imagePath, 'sections'));
            }

            return $deleted;
        });
    }

    private function generateUniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source);
        if ($base === '') {
            $base = trim((string) preg_replace('/[^\p{L}\p{N}]+/u', '-', $source), '-');
        }
        $base = $base !== '' ? $base : 'section-'.Str::lower(Str::random(6));

        $slug = $base;
        $counter = 1;

        while (Section::where('slug', $slug)
            ->when($ignoreId !== null, static fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
