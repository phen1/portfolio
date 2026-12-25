<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class AboutSection extends Model
{
    use HasFactory;

    protected $fillable = [
        'section_title',
        'section_subtitle',
        'biography',
        'career_background',
        'development_philosophy',
        'working_approach',
        'strengths',
        'technical_interests',
        'profile_image_path',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'strengths' => 'array',
            'technical_interests' => 'array',
            'is_active' => 'boolean',
        ];
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    public function getProfileImageUrlAttribute(): ?string
    {
        if (! $this->profile_image_path) {
            return null;
        }

        if (str_starts_with($this->profile_image_path, 'http://') || str_starts_with($this->profile_image_path, 'https://')) {
            return $this->profile_image_path;
        }

        return url(Storage::disk('public')->url($this->profile_image_path));
    }
}
