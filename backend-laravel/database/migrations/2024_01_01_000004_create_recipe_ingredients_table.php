<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('recipe_ingredients', function (Blueprint $table) {
            $table->unsignedBigInteger('recipe_id');
            $table->unsignedBigInteger('ingredient_id');
            $table->string('quantity', 50)->nullable();
            $table->string('unit', 50)->nullable();
            
            $table->primary(['recipe_id', 'ingredient_id']);
            
            $table->foreign('recipe_id')
                  ->references('recipe_id')
                  ->on('recipes')
                  ->onDelete('cascade');
            
            $table->foreign('ingredient_id')
                  ->references('ingredient_id')
                  ->on('ingredients')
                  ->onDelete('restrict');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('recipe_ingredients');
    }
};
