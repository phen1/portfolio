<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profiles', function (Blueprint $table): void {
            $table->id();
            $table->string('full_name');
            $table->string('brand_name')->nullable();
            $table->string('headline');
            $table->string('subheadline')->nullable();
            $table->text('short_bio')->nullable();
            $table->string('years_of_experience_label')->nullable();
            $table->string('location')->nullable();
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('availability_status')->nullable();
            $table->boolean('is_available')->default(true);
            $table->string('avatar_path')->nullable();
            $table->string('cv_path')->nullable();
            $table->string('cv_filename')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
