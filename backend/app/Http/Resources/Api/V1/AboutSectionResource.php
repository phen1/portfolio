<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\AboutSection */
class AboutSectionResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'section_title' => $this->section_title,
            'section_subtitle' => $this->section_subtitle,
            'biography' => $this->biography,
            'career_background' => $this->career_background,
            'development_philosophy' => $this->development_philosophy,
            'working_approach' => $this->working_approach,
            'strengths' => $this->strengths ?? [],
            'technical_interests' => $this->technical_interests ?? [],
            'profile_image_url' => $this->profile_image_url,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
