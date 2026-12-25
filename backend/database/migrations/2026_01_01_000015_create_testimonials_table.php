<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('testimonials', function (Blueprint $table): void {
            $table->id();
            $table->string('author_name');
            $table->string('author_title');
            $table->string('company')->nullable();
            $table->string('avatar_path')->nullable();
            $table->text('content');
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['is_published', 'display_order'], 'testimonials_pub_order_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('testimonials');
    }
};
