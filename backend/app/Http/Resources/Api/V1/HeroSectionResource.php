<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\HeroSection */
class HeroSectionResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'eyebrow_text' => $this->eyebrow_text,
            'title' => $this->title,
            'highlighted_title' => $this->highlighted_title,
            'subtitle' => $this->subtitle,
            'description' => $this->description,
            'primary_cta_label' => $this->primary_cta_label,
            'primary_cta_url' => $this->primary_cta_url,
            'secondary_cta_label' => $this->secondary_cta_label,
            'secondary_cta_url' => $this->secondary_cta_url,
            'show_cv_button' => $this->show_cv_button,
            'cv_button_label' => $this->cv_button_label,
            'show_social_links' => $this->show_social_links,
            'three_d_mode' => $this->three_d_mode,
            'accent_color' => $this->accent_color,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
