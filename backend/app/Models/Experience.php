<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Experience extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'company_name',
        'job_title',
        'employment_type',
        'location',
        'start_date',
        'end_date',
        'is_current',
        'period_label',
        'description',
        'responsibilities',
        'technologies',
        'achievements',
        'is_published',
        'display_order',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'is_current' => 'boolean',
            'responsibilities' => 'array',
            'technologies' => 'array',
            'achievements' => 'array',
            'is_published' => 'boolean',
            'display_order' => 'integer',
        ];
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('display_order')->orderByDesc('start_date');
    }

    public function getFormattedPeriodAttribute(): string
    {
        if (filled($this->period_label)) {
            return (string) $this->period_label;
        }

        $start = $this->start_date ? $this->start_date->format('M Y') : '';
        $end = $this->is_current ? 'Present' : ($this->end_date ? $this->end_date->format('M Y') : '');

        return trim($start.($start && $end ? ' — ' : '').$end);
    }
}
