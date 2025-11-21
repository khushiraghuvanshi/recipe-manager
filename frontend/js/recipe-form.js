document.addEventListener("DOMContentLoaded", () => {
  loadCategories();

  const form = document.getElementById("recipeForm");
  if (form) {
    form.addEventListener("submit", submitRecipe);
  }
});

async function loadCategories() {
  try {
    const categories = await apiGet("/categories");
    const select = document.querySelector("select");
    
    // Clear existing options except the first one
    while (select.options.length > 1) {
      select.remove(1);
    }

    categories.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.category_id;
      opt.textContent = c.name;
      select.appendChild(opt);
    });
  } catch (err) {
    console.error("Failed to load categories:", err);
  }
}

async function submitRecipe(e) {
  e.preventDefault();

  const form = e.target;
  const title = form.querySelector('input[type="text"]').value;
  const category_id = form.querySelector('select').value;
  const steps = form.querySelector('textarea').value;

  if (!title || !category_id || !steps) {
    alert("Please fill in all required fields");
    return;
  }

  // Collect ingredients from ingredient rows
  const ingredients = [];
  const rows = form.querySelectorAll(".ingredient-row");
  rows.forEach(row => {
    const inputs = row.querySelectorAll('input');
    const name = inputs[0].value.trim();
    const quantity = inputs[1].value.trim();
    const unit = inputs[2].value.trim();
    
    if (name) {
      ingredients.push({ name, quantity, unit });
    }
  });

  const data = {
    title,
    category_id: parseInt(category_id),
    steps,
    ingredients
  };

  try {
    await apiPost("/recipes", data);
    alert("Recipe Saved!");
    window.location.href = "recipe-list.html";
  } catch (err) {
    console.error("Failed to save recipe:", err);
    alert("Failed to save recipe. Please try again.");
  }
}
