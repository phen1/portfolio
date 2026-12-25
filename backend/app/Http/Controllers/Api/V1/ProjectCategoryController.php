<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProjectCategoryResource;
use App\Models\ProjectCategory;
use App\Support\PortfolioCache;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectCategoryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $payload = PortfolioCache::remember('project_categories', 'active', function () use ($request): array {
            $categories = ProjectCategory::query()
                ->active()
                ->withCount('publishedProjects')
                ->ordered()
                ->get();

            return [
                'data' => ProjectCategoryResource::collection($categories)->resolve($request),
                'meta' => [
                    'total' => $categories->count(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('project_categories'));
    }
}
