<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class SiteSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'site_name',
        'site_tagline',
        'logo_path',
        'favicon_path',
        'contact_email',
        'contact_phone',
        'contact_location',
        'footer_description',
        'copyright_name',
        'enable_3d_effects',
        'show_testimonials',
        'show_education',
        'show_certifications',
        'maintenance_mode',
    ];

    protected function casts(): array
    {
        return [
            'enable_3d_effects' => 'boolean',
            'show_testimonials' => 'boolean',
            'show_education' => 'boolean',
            'show_certifications' => 'boolean',
            'maintenance_mode' => 'boolean',
        ];
    }

    public function getLogoUrlAttribute(): ?string
    {
        return $this->logo_path ? url(Storage::disk('public')->url($this->logo_path)) : null;
    }

    public function getFaviconUrlAttribute(): ?string
    {
        return $this->favicon_path ? url(Storage::disk('public')->url($this->favicon_path)) : null;
    }
}
