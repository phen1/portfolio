<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ServiceResource;
use App\Models\Service;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('services', 'all', function () use ($request): array {
            $services = Service::query()->published()->ordered()->get();

            return [
                'data' => ServiceResource::collection($services)->resolve($request),
                'meta' => [
                    'total' => $services->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('services'));
    }
}
