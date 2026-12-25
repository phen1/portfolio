<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class SeoSetting extends Model
{
    use HasFactory;

    public const PAGE_KEYS = [
        'default' => 'Global Default',
        'home' => 'Home Page',
        'projects' => 'Projects Listing Page',
    ];

    protected $fillable = [
        'page_key',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'og_title',
        'og_description',
        'og_image_path',
        'twitter_card',
        'canonical_url',
        'robots',
    ];

    public function getOgImageUrlAttribute(): ?string
    {
        if (! $this->og_image_path) {
            return null;
        }

        if (str_starts_with($this->og_image_path, 'http://') || str_starts_with($this->og_image_path, 'https://')) {
            return $this->og_image_path;
        }

        return url(Storage::disk('public')->url($this->og_image_path));
    }
}
