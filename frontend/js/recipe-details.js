document.addEventListener("DOMContentLoaded", loadDetails);

async function loadDetails() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    document.getElementById("detailsContainer").innerHTML = '<p>No recipe ID provided.</p>';
    return;
  }

  try {
    const data = await apiGet(`/recipes/${id}`);

    const ingredientsList = data.ingredients && data.ingredients.length > 0
      ? data.ingredients.map(i => `<li>${i.name} — ${i.quantity} ${i.unit}</li>`).join("")
      : '<li>No ingredients listed</li>';

    document.getElementById("detailsContainer").innerHTML = `
      <div class="card">
        <h1>${data.title}</h1>
        <p class="meta"><strong>Category:</strong> ${data.category_name || 'Uncategorized'}</p>
        
        <h3>Ingredients</h3>
        <ul class="ingredients-list">
          ${ingredientsList}
        </ul>

        <h3>Preparation Steps</h3>
        <p style="white-space: pre-wrap;">${data.steps || 'No steps provided'}</p>

        <div class="controls">
          <button onclick="deleteRecipe(${id})" class="btn" style="background: #743a3a;">Delete Recipe</button>
          <a href="recipe-list.html" class="btn ghost">Back to List</a>
        </div>
      </div>
    `;
  } catch (err) {
    console.error("Failed to load recipe:", err);
    document.getElementById("detailsContainer").innerHTML = '<p>Error loading recipe details. <a href="recipe-list.html">Back to list</a></p>';
  }
}

async function deleteRecipe(id) {
  if (confirm("Are you sure you want to delete this recipe?")) {
    try {
      await apiDelete(`/recipes/${id}`);
      alert("Recipe deleted successfully!");
      window.location.href = "recipe-list.html";
    } catch (err) {
      console.error("Failed to delete recipe:", err);
      alert("Failed to delete recipe. Please try again.");
    }
  }
}
