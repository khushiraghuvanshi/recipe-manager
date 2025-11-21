-- schema.sql
DROP DATABASE IF EXISTS recipe_manager;
CREATE DATABASE recipe_manager;
USE recipe_manager;

-- categories
CREATE TABLE categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- recipes
CREATE TABLE recipes (
  recipe_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category_id INT,
  steps TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
);

-- ingredients
CREATE TABLE ingredients (
  ingredient_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL UNIQUE
);

-- pivot table: recipe_ingredients
CREATE TABLE recipe_ingredients (
  recipe_id INT NOT NULL,
  ingredient_id INT NOT NULL,
  quantity VARCHAR(50),
  unit VARCHAR(50),
  PRIMARY KEY (recipe_id, ingredient_id),
  FOREIGN KEY (recipe_id) REFERENCES recipes(recipe_id) ON DELETE CASCADE,
  FOREIGN KEY (ingredient_id) REFERENCES ingredients(ingredient_id) ON DELETE RESTRICT
);

-- sample data
INSERT INTO categories (name) VALUES ('Breakfast'),('Lunch'),('Dinner'),('Dessert'),('Snack');

INSERT INTO ingredients (name) VALUES ('Flour'),('Sugar'),('Eggs'),('Milk'),('Salt');

INSERT INTO recipes (title, category_id, steps) VALUES
('Pancakes', 1, '1. Mix ingredients\n2. Cook on pan'),
('Scrambled Eggs', 1, '1. Whisk eggs\n2. Cook with butter');

-- link ingredients to Pancakes
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit)
VALUES
(1, 1, '1.5', 'cups'),
(1, 2, '2', 'tbsp'),
(1, 3, '2', 'pcs'),
(1, 4, '1', 'cup');

-- link ingredients to Scrambled Eggs
INSERT INTO recipe_ingredients (recipe_id, ingredient_id, quantity, unit)
VALUES
(2, 3, '3', 'pcs'),
(2, 5, 'pinch', ''); 
