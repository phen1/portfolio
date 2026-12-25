<?php

namespace Database\Factories;

use App\Models\Skill;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Skill> */
class SkillFactory extends Factory
{
    protected $model = Skill::class;

    public function definition(): array
    {
        $name = Str::title(fake()->unique()->word());

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'category' => 'backend',
            'icon' => 'code-2',
            'proficiency_label' => 'Production',
            'proficiency_level' => 85,
            'description' => fake()->sentence(8),
            'is_featured' => true,
            'is_published' => true,
            'display_order' => 1,
        ];
    }
}
