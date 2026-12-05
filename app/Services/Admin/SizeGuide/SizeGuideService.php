<?php

declare(strict_types=1);

namespace App\Services\Admin\SizeGuide;

use App\Models\SizeGuide;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class SizeGuideService
{
    private const CACHE_TTL = 600;

    public function paginate(int $perPage = 15, int $page = 1, string $search = ''): LengthAwarePaginator
    {
        $search = trim($search);

        return CacheVersion::remember(
            'size_guides',
            'admin_list',
            ['per_page' => $perPage, 'page' => $page, 'search' => $search],
            self::CACHE_TTL,
            static function () use ($perPage, $page, $search): LengthAwarePaginator {
                return SizeGuide::select(['id', 'name', 'table', 'notes', 'is_active', 'created_at'])
                    ->withCount('categories')
                    ->when($search !== '', static fn ($q) => $q->where('name', 'like', "%{$search}%"))
                    ->ordered()
                    ->paginate($perPage, ['*'], 'page', $page);
            }
        );
    }

    public function listActive(): Collection
    {
        return CacheVersion::remember('size_guides', 'active_list', [], 3600, static function (): Collection {
            return SizeGuide::select(['id', 'name'])
                ->active()
                ->orderBy('name', 'asc')
                ->get();
        });
    }

    public function find(int $id): SizeGuide
    {
        return CacheVersion::remember(
            'size_guides',
            'single',
            ['id' => $id],
            self::CACHE_TTL,
            static fn (): SizeGuide => SizeGuide::select(['id', 'name', 'table', 'notes', 'is_active'])->findOrFail($id)
        );
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): SizeGuide
    {
        return DB::transaction(function () use ($data): SizeGuide {
            return SizeGuide::create([
                'name' => $data['name'],
                'table' => $this->normalizeTable($data['headers'] ?? [], $data['rows'] ?? []),
                'notes' => $data['notes'] ?? null,
                'is_active' => (bool) ($data['is_active'] ?? true),
            ]);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(SizeGuide $sizeGuide, array $data): SizeGuide
    {
        return DB::transaction(function () use ($sizeGuide, $data): SizeGuide {
            $sizeGuide->update([
                'name' => $data['name'],
                'table' => $this->normalizeTable($data['headers'] ?? [], $data['rows'] ?? []),
                'notes' => $data['notes'] ?? null,
                'is_active' => (bool) ($data['is_active'] ?? $sizeGuide->is_active),
            ]);

            return $sizeGuide->fresh();
        });
    }

    public function delete(SizeGuide $sizeGuide): bool
    {
        return DB::transaction(static fn (): bool => (bool) $sizeGuide->delete());
    }

    /**
     * @param  array<int, mixed>  $headers
     * @param  array<int, mixed>  $rows
     * @return array{headers: list<string>, rows: list<list<string>>}
     */
    private function normalizeTable(array $headers, array $rows): array
    {
        $cleanHeaders = array_values(array_map(
            static fn (mixed $h): string => trim((string) $h),
            $headers
        ));

        $colCount = count($cleanHeaders);
        $cleanRows = [];

        foreach ($rows as $row) {
            if (! is_array($row)) {
                continue;
            }
            $cells = [];
            for ($i = 0; $i < $colCount; $i++) {
                $cells[] = trim((string) ($row[$i] ?? ''));
            }
            if (array_filter($cells, static fn (string $c): bool => $c !== '') !== []) {
                $cleanRows[] = $cells;
            }
        }

        return [
            'headers' => $cleanHeaders,
            'rows' => $cleanRows,
        ];
    }
}
