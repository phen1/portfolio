<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\TestimonialResource;
use App\Models\Testimonial;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('testimonials', 'all', function () use ($request): array {
            $testimonials = Testimonial::query()->published()->ordered()->get();

            return [
                'data' => TestimonialResource::collection($testimonials)->resolve($request),
                'meta' => [
                    'total' => $testimonials->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('testimonials'));
    }
}
