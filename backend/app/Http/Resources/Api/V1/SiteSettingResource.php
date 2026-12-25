<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\SiteSetting */
class SiteSettingResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'site_name' => $this->site_name,
            'site_tagline' => $this->site_tagline,
            'logo_url' => $this->logo_url,
            'favicon_url' => $this->favicon_url,
            'contact_email' => $this->contact_email,
            'contact_phone' => $this->contact_phone,
            'contact_location' => $this->contact_location,
            'footer_description' => $this->footer_description,
            'copyright_name' => $this->copyright_name,
            'enable_3d_effects' => $this->enable_3d_effects,
            'show_testimonials' => $this->show_testimonials,
            'show_education' => $this->show_education,
            'show_certifications' => $this->show_certifications,
            'maintenance_mode' => $this->maintenance_mode,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
