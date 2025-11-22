# Test Laravel API Endpoints

Write-Host "Testing Laravel Recipe Manager API..." -ForegroundColor Green
Write-Host ""

# Test Categories endpoint
Write-Host "1. Testing GET /api/categories..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/categories" -Method GET
    Write-Host "✓ Categories API working!" -ForegroundColor Green
    Write-Host "Found $($response.Count) categories" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Categories API failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""

# Test Recipes endpoint
Write-Host "2. Testing GET /api/recipes..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/recipes" -Method GET
    Write-Host "✓ Recipes API working!" -ForegroundColor Green
    Write-Host "Found $($response.Count) recipes" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Recipes API failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""

# Test Frontend
Write-Host "3. Testing Frontend..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://127.0.0.1:8000" -Method GET
    if ($response.StatusCode -eq 200) {
        Write-Host "✓ Frontend is accessible!" -ForegroundColor Green
    }
} catch {
    Write-Host "✗ Frontend failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "All tests completed!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "Access your application at: http://localhost:8000" -ForegroundColor Cyan
