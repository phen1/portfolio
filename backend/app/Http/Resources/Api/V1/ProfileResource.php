<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Profile */
class ProfileResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'full_name' => $this->full_name,
            'brand_name' => $this->brand_name,
            'headline' => $this->headline,
            'subheadline' => $this->subheadline,
            'short_bio' => $this->short_bio,
            'years_of_experience_label' => $this->years_of_experience_label,
            'location' => $this->location,
            'email' => $this->email,
            'phone' => $this->phone,
            'availability_status' => $this->availability_status,
            'is_available' => $this->is_available,
            'avatar_url' => $this->avatar_url,
            'cv_url' => $this->cv_url,
            'cv_filename' => $this->cv_filename,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
