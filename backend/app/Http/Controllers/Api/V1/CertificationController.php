<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\CertificationResource;
use App\Models\Certification;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CertificationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('certifications', 'all', function () use ($request): array {
            $certifications = Certification::query()->published()->ordered()->get();

            return [
                'data' => CertificationResource::collection($certifications)->resolve($request),
                'meta' => [
                    'total' => $certifications->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('certifications'));
    }
}
