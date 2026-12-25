<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Experience */
class ExperienceResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'company_name' => $this->company_name,
            'job_title' => $this->job_title,
            'employment_type' => $this->employment_type,
            'location' => $this->location,
            'start_date' => $this->start_date?->toDateString(),
            'end_date' => $this->end_date?->toDateString(),
            'is_current' => $this->is_current,
            'period_label' => $this->formatted_period,
            'description' => $this->description,
            'responsibilities' => $this->responsibilities ?? [],
            'technologies' => $this->technologies ?? [],
            'achievements' => $this->achievements ?? [],
            'display_order' => $this->display_order,
        ];
    }
}
