<?php

namespace App\Http\Controllers;

use App\Models\Recipe;
use App\Models\Ingredient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RecipeController extends Controller
{
    public function index()
    {
        try {
            $recipes = Recipe::select('recipes.recipe_id', 'recipes.title', 'recipes.category_id', 'categories.name as category_name', 'recipes.created_at')
                ->leftJoin('categories', 'recipes.category_id', '=', 'categories.category_id')
                ->orderBy('recipes.created_at', 'desc')
                ->get();
            
            return response()->json($recipes);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch recipes'], 500);
        }
    }

    public function show($id)
    {
        try {
            $recipe = Recipe::select('recipes.recipe_id', 'recipes.title', 'recipes.category_id', 'categories.name as category_name', 'recipes.steps', 'recipes.created_at')
                ->leftJoin('categories', 'recipes.category_id', '=', 'categories.category_id')
                ->where('recipes.recipe_id', $id)
                ->first();

            if (!$recipe) {
                return response()->json(['error' => 'Recipe not found'], 404);
            }

            $ingredients = DB::table('recipe_ingredients')
                ->join('ingredients', 'recipe_ingredients.ingredient_id', '=', 'ingredients.ingredient_id')
                ->where('recipe_ingredients.recipe_id', $id)
                ->select('ingredients.ingredient_id', 'ingredients.name', 'recipe_ingredients.quantity', 'recipe_ingredients.unit')
                ->get();

            $recipe->ingredients = $ingredients;

            return response()->json($recipe);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to fetch recipe'], 500);
        }
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'category_id' => 'nullable|integer',
            'steps' => 'nullable|string',
            'ingredients' => 'array'
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'Title required'], 400);
        }

        DB::beginTransaction();
        try {
            $recipe = Recipe::create([
                'title' => $request->title,
                'category_id' => $request->category_id,
                'steps' => $request->steps
            ]);

            if ($request->has('ingredients') && is_array($request->ingredients)) {
                foreach ($request->ingredients as $ing) {
                    if (isset($ing['name']) && !empty(trim($ing['name']))) {
                        $ingredientName = trim($ing['name']);
                        
                        $ingredient = Ingredient::firstOrCreate(['name' => $ingredientName]);
                        
                        $recipe->ingredients()->attach($ingredient->ingredient_id, [
                            'quantity' => $ing['quantity'] ?? null,
                            'unit' => $ing['unit'] ?? null
                        ]);
                    }
                }
            }

            DB::commit();
            return response()->json(['recipe_id' => $recipe->recipe_id], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Failed to create recipe'], 500);
        }
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'category_id' => 'nullable|integer',
            'steps' => 'nullable|string',
            'ingredients' => 'array'
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'Title required'], 400);
        }

        DB::beginTransaction();
        try {
            $recipe = Recipe::find($id);
            
            if (!$recipe) {
                return response()->json(['error' => 'Recipe not found'], 404);
            }

            $recipe->update([
                'title' => $request->title,
                'category_id' => $request->category_id,
                'steps' => $request->steps
            ]);

            // Remove old ingredients
            $recipe->ingredients()->detach();

            // Add new ingredients
            if ($request->has('ingredients') && is_array($request->ingredients)) {
                foreach ($request->ingredients as $ing) {
                    if (isset($ing['name']) && !empty(trim($ing['name']))) {
                        $ingredientName = trim($ing['name']);
                        
                        $ingredient = Ingredient::firstOrCreate(['name' => $ingredientName]);
                        
                        $recipe->ingredients()->attach($ingredient->ingredient_id, [
                            'quantity' => $ing['quantity'] ?? null,
                            'unit' => $ing['unit'] ?? null
                        ]);
                    }
                }
            }

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Failed to update recipe'], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $recipe = Recipe::find($id);
            
            if (!$recipe) {
                return response()->json(['error' => 'Recipe not found'], 404);
            }

            $recipe->delete();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to delete recipe'], 500);
        }
    }
}
