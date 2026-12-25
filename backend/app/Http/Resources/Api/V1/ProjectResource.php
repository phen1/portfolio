<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Project */
class ProjectResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'full_description' => $this->full_description,
            'architecture_notes' => $this->architecture_notes,
            'role' => $this->role,
            'client_label' => $this->client_label,
            'period_label' => $this->period_label,
            'thumbnail_url' => $this->thumbnail_url,
            'technologies' => $this->technologies ?? [],
            'live_url' => $this->live_url,
            'github_url' => $this->github_url,
            'is_featured' => $this->is_featured,
            'status' => $this->status,
            'published_at' => $this->published_at?->toIso8601String(),
            'display_order' => $this->display_order,
            'seo' => [
                'title' => $this->seo_title ?: $this->title,
                'description' => $this->seo_description ?: $this->short_description,
            ],
            'categories' => ProjectCategoryResource::collection($this->whenLoaded('categories')),
            'images' => ProjectImageResource::collection($this->whenLoaded('images')),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
