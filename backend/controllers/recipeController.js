
const pool = require('../models/db');

async function findOrCreateIngredient(name) {
  name = name.trim();
  if (!name) throw new Error('Ingredient name empty');
  // try to find
  const [rows] = await pool.query('SELECT ingredient_id FROM ingredients WHERE name = ?', [name]);
  if (rows.length) return rows[0].ingredient_id;
  // insert
  const [result] = await pool.query('INSERT INTO ingredients (name) VALUES (?)', [name]);
  return result.insertId;
}

const getAllRecipes = async (req, res) => {
  try {
    const [recipes] = await pool.query(`
      SELECT r.recipe_id, r.title, r.category_id, c.name AS category_name, r.created_at
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.category_id
      ORDER BY r.created_at DESC
    `);
    res.json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
};

const getRecipeById = async (req, res) => {
  const { id } = req.params;
  try {
    const [[recipeRows]] = await pool.query(`
      SELECT r.recipe_id, r.title, r.category_id, c.name AS category_name, r.steps, r.created_at
      FROM recipes r
      LEFT JOIN categories c ON r.category_id = c.category_id
      WHERE r.recipe_id = ?
    `, [id]);

    if (!recipeRows) return res.status(404).json({ error: 'Recipe not found' });

    // ingredients
    const [ings] = await pool.query(`
      SELECT i.ingredient_id, i.name, ri.quantity, ri.unit
      FROM recipe_ingredients ri
      JOIN ingredients i ON ri.ingredient_id = i.ingredient_id
      WHERE ri.recipe_id = ?
    `, [id]);

    res.json({ ...recipeRows, ingredients: ings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recipe' });
  }
};

const createRecipe = async (req, res) => {
  const { title, category_id, steps, ingredients } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const [rResult] = await conn.query(
      'INSERT INTO recipes (title, category_id, steps) VALUES (?, ?, ?)',
      [title, category_id || null, steps || null]
    );
    const recipeId = rResult.insertId;

    // ingredients: array of { name, quantity, unit }
    if (Array.isArray(ingredients) && ingredients.length) {
      for (const item of ingredients) {
        if (!item || !item.name) continue;
        const ingredientId = await findOrCreateIngredient(item.name);
        await conn.query(
          'INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES (?, ?, ?, ?)',
          [recipeId, ingredientId, item.quantity || null, item.unit || null]
        );
      }
    }

    await conn.commit();
    res.status(201).json({ recipe_id: recipeId });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: 'Failed to create recipe' });
  } finally {
    conn.release();
  }
};

const updateRecipe = async (req, res) => {
  const { id } = req.params;
  const { title, category_id, steps, ingredients } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // update recipe
    const [rRes] = await conn.query(
      'UPDATE recipes SET title = ?, category_id = ?, steps = ? WHERE recipe_id = ?',
      [title, category_id || null, steps || null, id]
    );
    if (rRes.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Recipe not found' });
    }

    // remove old pivot entries
    await conn.query('DELETE FROM recipe_ingredients WHERE recipe_id = ?', [id]);

    // insert new pivot entries
    if (Array.isArray(ingredients) && ingredients.length) {
      for (const item of ingredients) {
        if (!item || !item.name) continue;
        const ingredientId = await findOrCreateIngredient(item.name);
        await conn.query(
          'INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit) VALUES (?, ?, ?, ?)',
          [id, ingredientId, item.quantity || null, item.unit || null]
        );
      }
    }

    await conn.commit();
    res.json({ success: true });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: 'Failed to update recipe' });
  } finally {
    conn.release();
  }
};

const deleteRecipe = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM recipes WHERE recipe_id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete recipe' });
  }
};

module.exports = {
  getAllRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
};
