<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('about_sections', function (Blueprint $table): void {
            $table->id();
            $table->string('section_title')->default('About Me');
            $table->string('section_subtitle')->nullable();
            $table->longText('biography');
            $table->text('career_background')->nullable();
            $table->text('development_philosophy')->nullable();
            $table->text('working_approach')->nullable();
            $table->json('strengths')->nullable();
            $table->json('technical_interests')->nullable();
            $table->string('profile_image_path')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('about_sections');
    }
};
