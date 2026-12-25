<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\AboutSectionResource;
use App\Models\AboutSection;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AboutSectionController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('about', 'active', function () use ($request): array {
            $about = AboutSection::query()->active()->latest('id')->first()
                ?? AboutSection::query()->latest('id')->first();

            return [
                'data' => $about ? (new AboutSectionResource($about))->resolve($request) : null,
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('about'));
    }
}
