<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Project> */
class ProjectFactory extends Factory
{
    protected $model = Project::class;

    public function definition(): array
    {
        $title = fake()->unique()->words(3, true);

        return [
            'title' => Str::title($title),
            'slug' => Str::slug($title),
            'short_description' => fake()->sentence(14),
            'full_description' => fake()->paragraphs(3, true),
            'architecture_notes' => fake()->paragraph(),
            'role' => 'Backend Developer',
            'client_label' => 'Confidential',
            'period_label' => '2024',
            'thumbnail_path' => null,
            'technologies' => ['PHP', 'Laravel', 'MySQL', 'Redis'],
            'live_url' => null,
            'github_url' => null,
            'is_featured' => false,
            'status' => Project::STATUS_PUBLISHED,
            'published_at' => now(),
            'display_order' => 1,
        ];
    }

    public function draft(): static
    {
        return $this->state(fn (): array => [
            'status' => Project::STATUS_DRAFT,
            'published_at' => null,
        ]);
    }

    public function featured(): static
    {
        return $this->state(fn (): array => [
            'is_featured' => true,
        ]);
    }
}
