<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Profile extends Model
{
    use HasFactory;

    protected $fillable = [
        'full_name',
        'brand_name',
        'headline',
        'subheadline',
        'short_bio',
        'years_of_experience_label',
        'location',
        'email',
        'phone',
        'availability_status',
        'is_available',
        'avatar_path',
        'cv_path',
        'cv_filename',
    ];

    protected function casts(): array
    {
        return [
            'is_available' => 'boolean',
        ];
    }

    public function getAvatarUrlAttribute(): ?string
    {
        return $this->resolvePublicUrl($this->avatar_path);
    }

    public function getCvUrlAttribute(): ?string
    {
        return $this->resolvePublicUrl($this->cv_path);
    }

    protected function resolvePublicUrl(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return url(Storage::disk('public')->url($path));
    }
}
