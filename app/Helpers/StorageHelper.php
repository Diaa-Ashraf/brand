<?php

declare(strict_types=1);

namespace App\Helpers;

use App\Services\ImageService;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class StorageHelper
{
    /** @var array<string, ?string> */
    private static array $urlCache = [];

    public static function uploadImage(Request $request, string $file_name, string $folder_name, string $new_name): string
    {
        self::$urlCache = [];
        $file = $request->file($file_name);

        $hashedFilename = Str::slug(config('app.name'), '-').'-'.Str::slug($new_name, '-').rand(1, 999999999).'.'.$file->getClientOriginalExtension();

        Storage::disk('public')->put("{$folder_name}/{$hashedFilename}", file_get_contents($file), 'public');

        return $hashedFilename;
    }

    public static function upload(UploadedFile $file, string $directory, int $quality = 82, int $maxWidth = 1200): string
    {
        self::$urlCache = [];

        return app(ImageService::class)->uploadAsWebp($file, $directory, $quality, $maxWidth);
    }

    public static function replace(UploadedFile $file, ?string $oldPath, string $directory, int $quality = 82, int $maxWidth = 1200): string
    {
        self::delete($oldPath, $directory);

        return self::upload($file, $directory, $quality, $maxWidth);
    }

    public static function delete(?string $path, string $directory = ''): void
    {
        self::$urlCache = [];

        if (! $path || $path === 'default.jpg') {
            return;
        }

        $disk = Storage::disk('public');

        if ($disk->exists($path)) {
            $disk->delete($path);

            return;
        }

        $prefixed = trim($directory, '/').'/'.ltrim($path, '/');
        if ($directory !== '' && $disk->exists($prefixed)) {
            $disk->delete($prefixed);
        }
    }

    public static function url(?string $path, string $directory = '', ?string $fallback = null): ?string
    {
        if (! $path) {
            return $fallback;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '//')) {
            return $path;
        }

        if (str_starts_with($path, '/storage/') || str_starts_with($path, 'storage/')) {
            return asset(ltrim($path, '/'));
        }

        $cacheKey = "{$directory}|{$path}|".($fallback ?? '');
        if (array_key_exists($cacheKey, self::$urlCache)) {
            return self::$urlCache[$cacheKey];
        }

        $disk = Storage::disk('public');

        if ($directory !== '' && $disk->exists(trim($directory, '/').'/'.ltrim($path, '/'))) {
            return self::$urlCache[$cacheKey] = $disk->url(trim($directory, '/').'/'.ltrim($path, '/'));
        }

        if ($disk->exists($path)) {
            return self::$urlCache[$cacheKey] = $disk->url($path);
        }

        if (file_exists(public_path($path))) {
            return self::$urlCache[$cacheKey] = asset($path);
        }

        return self::$urlCache[$cacheKey] = $fallback;
    }
}
