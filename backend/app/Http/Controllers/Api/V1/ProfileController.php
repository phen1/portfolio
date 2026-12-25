<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProfileResource;
use App\Models\Profile;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('profile', 'primary', function () use ($request): array {
            $profile = Profile::query()->first();

            return [
                'data' => $profile ? (new ProfileResource($profile))->resolve($request) : null,
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('profile'));
    }
}
