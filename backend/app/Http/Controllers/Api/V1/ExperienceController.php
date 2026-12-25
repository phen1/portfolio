<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ExperienceResource;
use App\Models\Experience;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExperienceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('experiences', 'all', function () use ($request): array {
            $experiences = Experience::query()->published()->ordered()->get();

            return [
                'data' => ExperienceResource::collection($experiences)->resolve($request),
                'meta' => [
                    'total' => $experiences->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('experiences'));
    }
}
