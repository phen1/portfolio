<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\SeoSettingResource;
use App\Models\SeoSetting;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SeoSettingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('seo', 'all', function () use ($request): array {
            $settings = SeoSetting::query()->orderBy('page_key')->get();

            return [
                'data' => SeoSettingResource::collection($settings)->resolve($request),
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('seo'));
    }

    public function show(Request $request, string $pageKey): JsonResponse
    {
        $payload = PortfolioCache::remember('seo', 'page:'.$pageKey, function () use ($request, $pageKey): array {
            $seo = SeoSetting::query()->where('page_key', $pageKey)->first()
                ?? SeoSetting::query()->where('page_key', 'default')->first();

            return [
                'data' => $seo ? (new SeoSettingResource($seo))->resolve($request) : null,
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('seo'));
    }
}
