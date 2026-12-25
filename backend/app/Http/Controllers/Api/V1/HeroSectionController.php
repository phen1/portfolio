<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\HeroSectionResource;
use App\Models\HeroSection;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class HeroSectionController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('hero', 'active', function () use ($request): array {
            $hero = HeroSection::query()->active()->latest('id')->first()
                ?? HeroSection::query()->latest('id')->first();

            return [
                'data' => $hero ? (new HeroSectionResource($hero))->resolve($request) : null,
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('hero'));
    }
}
