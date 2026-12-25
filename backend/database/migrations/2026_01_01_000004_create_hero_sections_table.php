<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hero_sections', function (Blueprint $table): void {
            $table->id();
            $table->string('eyebrow_text')->nullable();
            $table->string('title');
            $table->string('highlighted_title')->nullable();
            $table->string('subtitle')->nullable();
            $table->text('description')->nullable();
            $table->string('primary_cta_label')->default('View Projects');
            $table->string('primary_cta_url')->default('#projects');
            $table->string('secondary_cta_label')->default('Contact Me');
            $table->string('secondary_cta_url')->default('#contact');
            $table->boolean('show_cv_button')->default(true);
            $table->string('cv_button_label')->default('Download CV');
            $table->boolean('show_social_links')->default(true);
            $table->string('three_d_mode', 50)->default('architectural_core');
            $table->string('accent_color', 20)->default('#38BDF8');
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hero_sections');
    }
};
