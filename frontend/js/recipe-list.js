document.addEventListener("DOMContentLoaded", loadRecipes);

async function loadRecipes() {
  try {
    const recipes = await apiGet("/recipes");
    const container = document.getElementById("recipeList");

    if (!recipes || recipes.length === 0) {
      container.innerHTML = '<p>No recipes found. <a href="add-recipe.html">Add your first recipe!</a></p>';
      return;
    }

    container.innerHTML = recipes.map(r => `
      <div class="recipe-card">
        <div class="recipe-info">
          <h3>${r.title}</h3>
          <p class="meta">${r.category_name || 'Uncategorized'}</p>
          <a href="recipe-details.html?id=${r.recipe_id}" class="btn">View Details</a>
        </div>
      </div>
    `).join("");
  } catch (err) {
    console.error("Failed to load recipes:", err);
    document.getElementById("recipeList").innerHTML = '<p>Error loading recipes. Please refresh the page.</p>';
  }
}
