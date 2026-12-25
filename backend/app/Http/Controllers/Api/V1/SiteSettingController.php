<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\SiteSettingResource;
use App\Models\SiteSetting;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SiteSettingController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('site_settings', 'primary', function () use ($request): array {
            $settings = SiteSetting::query()->first();

            return [
                'data' => $settings ? (new SiteSettingResource($settings))->resolve($request) : null,
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('site_settings'));
    }
}
