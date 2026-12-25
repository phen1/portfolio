<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\EducationResource;
use App\Models\Education;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class EducationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('educations', 'all', function () use ($request): array {
            $educations = Education::query()->published()->ordered()->get();

            return [
                'data' => EducationResource::collection($educations)->resolve($request),
                'meta' => [
                    'total' => $educations->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('educations'));
    }
}
