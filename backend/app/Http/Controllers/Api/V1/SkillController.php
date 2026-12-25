<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\SkillResource;
use App\Models\Skill;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $category = $request->string('category')->trim()->toString();
        $featured = $request->has('featured') ? $request->boolean('featured') : null;
        $cacheSuffix = http_build_query([
            'category' => $category,
            'featured' => $featured,
        ]);

        $payload = PortfolioCache::remember('skills', $cacheSuffix, function () use ($request, $category, $featured): array {
            $query = Skill::query()->published()->ordered();

            if ($category !== '') {
                $query->where('category', $category);
            }

            if ($featured !== null) {
                $query->where('is_featured', $featured);
            }

            $skills = $query->get();

            $categories = collect(Skill::CATEGORIES)
                ->map(fn (string $label, string $key): array => [
                    'key' => $key,
                    'label' => $label,
                    'count' => $skills->where('category', $key)->count(),
                ])
                ->values()
                ->all();

            return [
                'data' => SkillResource::collection($skills)->resolve($request),
                'meta' => [
                    'total' => $skills->count(),
                    'categories' => $categories,
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('skills'));
    }
}
