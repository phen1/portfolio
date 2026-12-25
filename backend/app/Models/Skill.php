<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Skill extends Model
{
    use HasFactory, SoftDeletes;

    public const CATEGORIES = [
        'backend' => 'Backend Development',
        'frontend' => 'Frontend Development',
        'database' => 'Database',
        'devops' => 'DevOps & Tools',
        'api' => 'API Development',
        'other' => 'Other Technologies',
    ];

    protected $fillable = [
        'name',
        'slug',
        'category',
        'icon',
        'proficiency_label',
        'proficiency_level',
        'description',
        'is_featured',
        'is_published',
        'display_order',
    ];

    protected function casts(): array
    {
        return [
            'proficiency_level' => 'integer',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
            'display_order' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::saving(function (Skill $skill): void {
            if (blank($skill->slug) && filled($skill->name)) {
                $skill->slug = Str::slug($skill->name);
            }
        });
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('display_order')->orderBy('name');
    }

    public function getCategoryLabelAttribute(): string
    {
        return self::CATEGORIES[$this->category] ?? Str::title(str_replace('_', ' ', (string) $this->category));
    }
}
