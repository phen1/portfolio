<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('project_category_project', function (Blueprint $table): void {
            $table->foreignId('project_id')
                ->constrained('projects')
                ->cascadeOnDelete();
            $table->foreignId('project_category_id')
                ->constrained('project_categories')
                ->cascadeOnDelete();

            $table->primary(['project_id', 'project_category_id'], 'project_cat_pivot_pk');
            $table->index('project_category_id', 'project_cat_pivot_cat_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('project_category_project');
    }
};
