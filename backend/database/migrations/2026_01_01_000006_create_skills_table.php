<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('skills', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('category', 50)->index();
            $table->string('icon', 80)->nullable();
            $table->string('proficiency_label', 60)->nullable();
            $table->unsignedTinyInteger('proficiency_level')->nullable();
            $table->string('description')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['category', 'is_published', 'display_order'], 'skills_cat_pub_order_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('skills');
    }
};
