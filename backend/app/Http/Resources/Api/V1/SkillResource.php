<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Skill */
class SkillResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'category' => $this->category,
            'category_label' => $this->category_label,
            'icon' => $this->icon,
            'proficiency_label' => $this->proficiency_label,
            'proficiency_level' => $this->proficiency_level,
            'description' => $this->description,
            'is_featured' => $this->is_featured,
            'display_order' => $this->display_order,
        ];
    }
}
