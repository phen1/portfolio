<?php

namespace Database\Factories;

use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Testimonial> */
class TestimonialFactory extends Factory
{
    protected $model = Testimonial::class;

    public function definition(): array
    {
        return [
            'author_name' => fake()->name(),
            'author_title' => fake()->jobTitle(),
            'company' => fake()->company(),
            'avatar_path' => null,
            'content' => fake()->paragraph(),
            'is_published' => true,
            'display_order' => 1,
        ];
    }
}
