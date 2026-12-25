<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\V1\ProjectResource;
use App\Models\Project;
use App\Support\PortfolioCache;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $category = $request->string('category')->trim()->toString();
        $featured = $request->has('featured') ? $request->boolean('featured') : null;
        $search = $request->string('search')->trim()->toString();
        $sort = $request->string('sort', 'order')->trim()->toString();
        $perPage = min(50, max(1, (int) $request->integer('per_page', 12)));
        $page = max(1, (int) $request->integer('page', 1));

        $cacheSuffix = http_build_query([
            'category' => $category,
            'featured' => $featured,
            'search' => $search,
            'sort' => $sort,
            'per_page' => $perPage,
            'page' => $page,
        ]);

        $payload = PortfolioCache::remember('projects', $cacheSuffix, function () use ($request, $category, $featured, $search, $sort, $perPage, $page): array {
            $query = Project::query()
                ->published()
                ->with(['categories', 'images']);

            if ($category !== '') {
                $query->whereHas('categories', function (Builder $builder) use ($category): void {
                    $builder->where('project_categories.slug', $category);
                });
            }

            if ($featured !== null) {
                $query->where('is_featured', $featured);
            }

            if ($search !== '') {
                $like = '%'.$search.'%';
                $query->where(function (Builder $builder) use ($like): void {
                    $builder->where('title', 'like', $like)
                        ->orWhere('short_description', 'like', $like)
                        ->orWhere('full_description', 'like', $like);
                });
            }

            match ($sort) {
                'latest' => $query->orderByDesc('published_at')->orderByDesc('id'),
                'title' => $query->orderBy('title'),
                default => $query->ordered(),
            };

            $paginator = $query->paginate($perPage, ['*'], 'page', $page);

            return [
                'data' => ProjectResource::collection($paginator->getCollection())->resolve($request),
                'meta' => [
                    'current_page' => $paginator->currentPage(),
                    'last_page' => $paginator->lastPage(),
                    'per_page' => $paginator->perPage(),
                    'total' => $paginator->total(),
                    'from' => $paginator->firstItem(),
                    'to' => $paginator->lastItem(),
                ],
            ];
        });

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('projects'));
    }

    public function show(Request $request, string $slug): JsonResponse
    {
        $payload = PortfolioCache::remember('projects', 'slug:'.$slug, function () use ($request, $slug): ?array {
            $project = Project::query()
                ->published()
                ->with(['categories', 'images'])
                ->where('slug', $slug)
                ->first();

            if (! $project) {
                return null;
            }

            return [
                'data' => (new ProjectResource($project))->resolve($request),
            ];
        });

        if ($payload === null) {
            return response()->json([
                'message' => 'Project not found.',
            ], 404);
        }

        return response()
            ->json($payload)
            ->header('X-Cache-Version', PortfolioCache::version('projects'));
    }
}
