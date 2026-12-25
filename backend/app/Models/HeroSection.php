<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class HeroSection extends Model
{
    use HasFactory;

    public const THREE_D_MODES = [
        'architectural_core' => 'Architectural Core (Geodesic + Rings)',
        'network_lattice' => 'Distributed Network Lattice',
        'minimal_orbs' => 'Minimal Geometric Orbs',
    ];

    protected $fillable = [
        'eyebrow_text',
        'title',
        'highlighted_title',
        'subtitle',
        'description',
        'primary_cta_label',
        'primary_cta_url',
        'secondary_cta_label',
        'secondary_cta_url',
        'show_cv_button',
        'cv_button_label',
        'show_social_links',
        'three_d_mode',
        'accent_color',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'show_cv_button' => 'boolean',
            'show_social_links' => 'boolean',
            'is_active' => 'boolean',
        ];
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }
}
