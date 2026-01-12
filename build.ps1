# PowerShell script to build and run both API and UI Docker containers

param(
    [string]$ConnectionString = "Server=host.docker.internal;Database=Tasks;User Id=sa;Password=sa;",
    [string]$ApiBaseUrl = "http://localhost:5000"
)

$scriptRoot = $PSScriptRoot
$apiPath = Join-Path $scriptRoot "API"
$uiPath = Join-Path $scriptRoot "UI"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Task Management System - Build Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# ============================================
# Build API
# ============================================
Write-Host "Building API..." -ForegroundColor Green
Write-Host "=================" -ForegroundColor Green

Set-Location $apiPath

# If connection string not provided, prompt user
if ([string]::IsNullOrWhiteSpace($ConnectionString)) {
    Write-Host "Connection String Configuration" -ForegroundColor Cyan
    Write-Host "Note: Use 'host.docker.internal' instead of hostname to connect to SQL Server on host" -ForegroundColor Yellow
    Write-Host "Leave empty to use default from appsettings.json" -ForegroundColor Gray
    $ConnectionString = Read-Host "Enter DefaultConnection string (or press Enter for default)"
} else {
    # If connection string contains a Windows hostname, suggest using host.docker.internal
    if ($ConnectionString -match "Server=([^;]+)" -and $matches[1] -notmatch "host\.docker\.internal" -and $matches[1] -notmatch "localhost" -and $matches[1] -notmatch "127\.0\.0\.1") {
        Write-Host "Note: Connection string uses hostname. Consider using 'host.docker.internal' for Docker containers." -ForegroundColor Yellow
    }
}

# Build the Docker image
Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t task-management-api .

if ($LASTEXITCODE -eq 0) {
    Write-Host "API build successful!" -ForegroundColor Green
    
    # Stop and remove existing container if it exists
    Write-Host "Stopping existing API container (if any)..." -ForegroundColor Yellow
    docker stop tms-api 2>$null
    docker rm tms-api 2>$null
    
    # Prepare docker run arguments
    $dockerArgs = @(
        "run", "-d",
        "-p", "5000:5000",
        "--name", "tms-api"
    )
    
    # Add connection string as environment variable if provided
    if (-not [string]::IsNullOrWhiteSpace($ConnectionString)) {
        $dockerArgs += "-e", "ConnectionStrings__DefaultConnection=$ConnectionString"
        Write-Host "Using custom connection string..." -ForegroundColor Yellow
    } else {
        Write-Host "Using default connection string from appsettings.json..." -ForegroundColor Yellow
    }
    
    $dockerArgs += "task-management-api"
    
    # Run the container
    Write-Host "Starting API container..." -ForegroundColor Green
    & docker $dockerArgs
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "API container started successfully!" -ForegroundColor Green
        
        # Wait a moment for API container to be ready
        Write-Host "Waiting for API container to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
        
        # Check container status
        $containerStatus = docker ps -a --filter "name=tms-api" --format "{{.Status}}"
        Write-Host "API container status: $containerStatus" -ForegroundColor Cyan
        
        # Check if container is running or exited
        $isRunning = docker ps --filter "name=tms-api" --format "{{.Names}}"
        if ([string]::IsNullOrWhiteSpace($isRunning)) {
            Write-Host "WARNING: API container is not running. Checking logs..." -ForegroundColor Yellow
            Write-Host "`nContainer logs:" -ForegroundColor Yellow
            docker logs tms-api
            Write-Host ""
            Write-Host "Common issues:" -ForegroundColor Yellow
            Write-Host "  - Database connection: Use 'host.docker.internal' instead of hostname for SQL Server" -ForegroundColor White
            Write-Host "  - Example: Server=host.docker.internal;Database=Tasks;..." -ForegroundColor Gray
        }
    } else {
        Write-Host "Failed to start API container. Check logs with: docker logs tms-api" -ForegroundColor Red
        Set-Location $scriptRoot
        Write-Host ""
        Write-Host "Press Enter to exit..." -ForegroundColor Gray
        Read-Host
        exit 1
    }
} else {
    Write-Host "API build failed. Check the error messages above." -ForegroundColor Red
    Set-Location $scriptRoot
    Write-Host ""
    Write-Host "Press Enter to exit..." -ForegroundColor Gray
    Read-Host
    exit 1
}

Write-Host ""

# ============================================
# Build UI
# ============================================
Write-Host "Building UI..." -ForegroundColor Green
Write-Host "===============" -ForegroundColor Green

Set-Location $uiPath

# Build the Docker image
Write-Host "Building Docker image with VITE_API_BASE_URL=$ApiBaseUrl..." -ForegroundColor Green
docker build --build-arg VITE_API_BASE_URL=$ApiBaseUrl -t task-management-frontend .

if ($LASTEXITCODE -eq 0) {
    Write-Host "UI build successful!" -ForegroundColor Green
    
    # Stop and remove existing container if it exists
    Write-Host "Stopping existing UI container (if any)..." -ForegroundColor Yellow
    docker stop tms-frontend 2>$null
    docker rm tms-frontend 2>$null
    
    # Run the container
    Write-Host "Starting UI container..." -ForegroundColor Green
    docker run -d -p 8080:80 --name tms-frontend task-management-frontend
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "UI container started successfully!" -ForegroundColor Green
    } else {
        Write-Host "Failed to start UI container. Check logs with: docker logs tms-frontend" -ForegroundColor Red
        Set-Location $scriptRoot
        Write-Host ""
        Write-Host "Press Enter to exit..." -ForegroundColor Gray
        Read-Host
        exit 1
    }
} else {
    Write-Host "UI build failed. Check the error messages above." -ForegroundColor Red
    Set-Location $scriptRoot
    Write-Host ""
    Write-Host "Press Enter to exit..." -ForegroundColor Gray
    Read-Host
    exit 1
}

# ============================================
# Summary
# ============================================
Set-Location $scriptRoot

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Build Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Show container statuses
Write-Host "Container Status:" -ForegroundColor Cyan
$apiStatus = docker ps -a --filter "name=tms-api" --format "{{.Status}}"
$uiStatus = docker ps -a --filter "name=tms-frontend" --format "{{.Status}}"
Write-Host "  API:  $apiStatus" -ForegroundColor White
Write-Host "  UI:   $uiStatus" -ForegroundColor White
Write-Host ""

Write-Host "Access Points:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:8080" -ForegroundColor Green
Write-Host "  API:      http://localhost:5000/api/Common" -ForegroundColor Green
Write-Host ""

Write-Host "Important Notes:" -ForegroundColor Yellow
Write-Host "  - API is available at: http://localhost:5000/api/Common" -ForegroundColor White
Write-Host "  - Check container logs if needed:" -ForegroundColor White
Write-Host "    - API:  docker logs tms-api" -ForegroundColor Gray
Write-Host "    - UI:   docker logs tms-frontend" -ForegroundColor Gray
Write-Host ""

# Wait a moment for containers to be ready, then open browser
Write-Host "Waiting for containers to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 2

Write-Host "Opening browser..." -ForegroundColor Yellow
Start-Process "http://localhost:5000/api/Common"
Start-Process "http://localhost:8080"

# Keep window open
Write-Host ""
Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host
