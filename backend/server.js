const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();
const db = require("./config/db");

const recipeRoutes = require('./routes/recipeRoutes');
const categoryRoutes = require('./routes/categoryRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files (no changes to frontend files required)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Mount routes at the paths expected by the frontend (e.g. /recipes, /categories)
app.use('/recipes', recipeRoutes);
app.use('/categories', categoryRoutes);

// Basic API health route
app.get('/api', (req, res) => res.send('Recipe Manager API is running'));

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
