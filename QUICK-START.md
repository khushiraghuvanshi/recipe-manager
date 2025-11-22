# Quick Start Guide - Recipe Manager (Laravel)

## Start the Application

```powershell
npm start
```

OR

```powershell
cd backend-laravel
php artisan serve
```

## Access Points

- **Website**: http://localhost:8000
- **API**: http://localhost:8000/api

## Common Commands

### Start Server
```powershell
cd C:\Users\khush\recipe-manager
npm start
```

### Stop Server
Press `Ctrl+C` in the terminal

### View Routes
```powershell
cd backend-laravel
php artisan route:list
```

### Clear Cache
```powershell
cd backend-laravel
php artisan cache:clear
php artisan config:clear
```

## Troubleshooting

### Port Already in Use
```powershell
cd backend-laravel
php artisan serve --port=8080
```
Then update `public/js/api.js`: Change `8000` to `8080`

### Database Connection Error
1. Start XAMPP
2. Verify MySQL is running
3. Check credentials in `backend-laravel/.env`

### Can't See Frontend
1. Clear browser cache
2. Check files exist in `backend-laravel/public/`
3. Restart server

## File Locations

- **Frontend Files**: `backend-laravel/public/`
- **Controllers**: `backend-laravel/app/Http/Controllers/`
- **Models**: `backend-laravel/app/Models/`
- **Routes**: `backend-laravel/routes/api.php`
- **Config**: `backend-laravel/.env`

## Need Help?

See detailed documentation: `README-LARAVEL.md`
