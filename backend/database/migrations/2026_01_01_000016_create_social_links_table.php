<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('social_links', function (Blueprint $table): void {
            $table->id();
            $table->string('platform', 60);
            $table->string('label', 80);
            $table->string('url');
            $table->string('icon', 80)->nullable();
            $table->boolean('is_published')->default(true);
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamps();

            $table->index(['is_published', 'display_order'], 'social_links_pub_order_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('social_links');
    }
};
