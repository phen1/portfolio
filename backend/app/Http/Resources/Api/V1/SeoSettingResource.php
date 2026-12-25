<?php

namespace App\Http\Resources\Api\V1;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\SeoSetting */
class SeoSettingResource extends JsonResource
{
    /** @return array<string, mixed> */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'page_key' => $this->page_key,
            'meta_title' => $this->meta_title,
            'meta_description' => $this->meta_description,
            'meta_keywords' => $this->meta_keywords,
            'og_title' => $this->og_title ?: $this->meta_title,
            'og_description' => $this->og_description ?: $this->meta_description,
            'og_image_url' => $this->og_image_url,
            'twitter_card' => $this->twitter_card,
            'canonical_url' => $this->canonical_url,
            'robots' => $this->robots,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
