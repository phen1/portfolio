<?php

namespace App\Support;

use Closure;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Throwable;

class PortfolioCache
{
    public const GROUPS = [
        'profile',
        'site_settings',
        'hero',
        'about',
        'skills',
        'experiences',
        'projects',
        'project_categories',
        'services',
        'educations',
        'certifications',
        'testimonials',
        'social_links',
        'seo',
    ];

    /**
     * Retrieve or store a cached payload under a versioned cache key.
     * Falls back safely to executing the callback if Redis is momentarily unavailable.
     */
    public static function remember(string $group, string $suffix, Closure $callback): mixed
    {
        $ttl = max(0, (int) config('portfolio.cache_ttl', 300));

        if ($ttl === 0) {
            return $callback();
        }

        try {
            $version = self::version($group);
            $key = sprintf('portfolio:%s:v%s:%s', $group, $version, md5($suffix));

            return Cache::remember($key, now()->addSeconds($ttl), $callback);
        } catch (Throwable $e) {
            Log::warning('PortfolioCache fallback triggered', [
                'group' => $group,
                'error' => $e->getMessage(),
            ]);

            return $callback();
        }
    }

    public static function version(string $group): string
    {
        try {
            $key = "portfolio:version:{$group}";
            $version = Cache::get($key);

            if ($version === null) {
                $version = '1';
                Cache::forever($key, $version);
            }

            return (string) $version;
        } catch (Throwable) {
            return '0';
        }
    }

    public static function globalVersion(): string
    {
        try {
            return (string) Cache::get('portfolio:version:global', '1');
        } catch (Throwable) {
            return '0';
        }
    }

    /**
     * Invalidate one or more logical content groups immediately.
     *
     * @param  string|array<int, string>  $groups
     */
    public static function invalidate(string|array $groups): void
    {
        $groupList = is_array($groups) ? $groups : [$groups];
        $nextVersion = (string) ((int) round(microtime(true) * 1000));

        try {
            foreach ($groupList as $group) {
                Cache::forever("portfolio:version:{$group}", $nextVersion);
            }

            Cache::forever('portfolio:version:global', $nextVersion);
        } catch (Throwable $e) {
            Log::warning('PortfolioCache invalidation failed', [
                'groups' => $groupList,
                'error' => $e->getMessage(),
            ]);
        }
    }

    public static function invalidateAll(): void
    {
        self::invalidate(self::GROUPS);
    }
}
