<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\SocialLinkResource;
use App\Models\SocialLink;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SocialLinkController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('social_links', 'all', function () use ($request): array {
            $links = SocialLink::query()->published()->ordered()->get();

            return [
                'data' => SocialLinkResource::collection($links)->resolve($request),
                'meta' => [
                    'total' => $links->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('social_links'));
    }
}
