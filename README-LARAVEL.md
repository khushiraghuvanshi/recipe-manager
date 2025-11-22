# Recipe Manager - Laravel Backend

## Overview
This project has been migrated from Node.js/Express backend to PHP Laravel backend while keeping the frontend (HTML, CSS, JS) unchanged.

## Tech Stack
- **Backend**: PHP Laravel 11.x
- **Frontend**: HTML, CSS, JavaScript
- **Database**: MySQL

## Project Structure
```
recipe-manager/
├── backend-laravel/          # Laravel backend (NEW)
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   ├── CategoryController.php
│   │   │   └── RecipeController.php
│   │   └── Models/
│   │       ├── Category.php
│   │       ├── Ingredient.php
│   │       └── Recipe.php
│   ├── database/migrations/
│   ├── routes/
│   │   ├── api.php           # API routes
│   │   └── web.php           # Frontend routes
│   ├── public/               # Frontend files (HTML, CSS, JS)
│   └── .env                  # Environment configuration
├── backend/                  # OLD Node.js backend (can be removed)
├── frontend/                 # Original frontend (backup)
└── sql/schema.sql           # Database schema
```

## Database Configuration

The Laravel backend uses the same MySQL database as before:
- Database: `recipe_manager`
- Host: `localhost`
- Port: `3306`
- Username: `root`
- Password: `pass123`

All configuration is in `backend-laravel/.env`

## Installation & Setup

### Prerequisites
- PHP 8.2 or higher
- Composer
- MySQL
- XAMPP (recommended)

### Steps

1. **Database Setup**
   ```bash
   # The database already exists with data
   # No migration needed if using existing database
   ```

2. **Install Dependencies**
   ```bash
   cd backend-laravel
   composer install
   ```

3. **Configure Environment**
   The `.env` file is already configured with:
   ```
   DB_CONNECTION=mysql
   DB_HOST=localhost
   DB_PORT=3306
   DB_DATABASE=recipe_manager
   DB_USERNAME=root
   DB_PASSWORD=pass123
   ```

4. **Start the Server**
   ```bash
   # From project root
   npm start
   
   # OR directly from Laravel folder
   cd backend-laravel
   php artisan serve
   ```

5. **Access Application**
   Open browser: `http://localhost:8000`

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category
- `DELETE /api/categories/{id}` - Delete category

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/{id}` - Get recipe details
- `POST /api/recipes` - Create new recipe
- `PUT /api/recipes/{id}` - Update recipe
- `DELETE /api/recipes/{id}` - Delete recipe

## Frontend Integration

The frontend files are now served directly from Laravel's `public` directory:
- All HTML, CSS, and JS files are in `backend-laravel/public/`
- API endpoint updated to: `http://localhost:8000/api`
- No changes to frontend code logic

## Migration from Node.js

### What Changed:
1. ✅ Backend converted from Node.js/Express to PHP/Laravel
2. ✅ All API endpoints maintained with same functionality
3. ✅ Frontend integrated into Laravel public directory
4. ✅ CORS configured for API access
5. ✅ Database connection switched to Laravel's Eloquent ORM

### What Stayed the Same:
- ✅ Frontend HTML, CSS, JavaScript files (no changes)
- ✅ Database schema and data
- ✅ API contract and endpoints
- ✅ User interface and functionality

## Removing Old Node.js Backend

Once you've verified everything works, you can safely remove:

```bash
Remove-Item -Path "C:\Users\khush\recipe-manager\backend" -Recurse -Force

Remove-Item -Path "C:\Users\khush\recipe-manager\node_modules" -Recurse -Force
```

## Troubleshooting

### Port Already in Use
If port 8000 is busy:
```bash
php artisan serve --port=8080
```
Then update frontend API endpoint in `public/js/api.js` to use port 8080

### Database Connection Issues
1. Ensure MySQL is running (start XAMPP)
2. Verify credentials in `.env`
3. Check database exists: `SHOW DATABASES;`

### CORS Errors
CORS is configured in `config/cors.php` to allow all origins during development.

## Development

### Adding New Features
1. Create controller: `php artisan make:controller ControllerName`
2. Create model: `php artisan make:model ModelName`
3. Create migration: `php artisan make:migration create_table_name`
4. Add routes in `routes/api.php`

### Running Tests
```bash
php artisan test
```

## Production Deployment

For production:
1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false`
3. Configure proper CORS origins in `config/cors.php`
4. Run: `php artisan config:cache`
5. Run: `php artisan route:cache`

## License
All rights reserved © 2025
