# PowerShell script to build and run the API Docker container

param(
    [string]$ConnectionString = "Server=LAPTOP-M2GE5M6Q;Database=Tasks;Trusted_Connection=True;MultipleActiveResultSets=True;"
)

# Navigate to API directory
Set-Location $PSScriptRoot

# If connection string not provided, prompt user
if ([string]::IsNullOrWhiteSpace($ConnectionString)) {
    Write-Host "Connection String Configuration" -ForegroundColor Cyan
    Write-Host "Leave empty to use default from appsettings.json" -ForegroundColor Gray
    $ConnectionString = Read-Host "Enter DefaultConnection string (or press Enter for default)"
}

# Build the Docker image
Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t task-management-api .

if ($LASTEXITCODE -eq 0) {
    Write-Host "Build successful!" -ForegroundColor Green
    
    # Stop and remove existing container if it exists
    Write-Host "Stopping existing container (if any)..." -ForegroundColor Yellow
    docker stop tms-api 2>$null
    docker rm tms-api 2>$null
    
    # Prepare docker run arguments
    $dockerArgs = @(
        "run", "-d",
        "-p", "5000:5000",
        "-p", "5001:5001",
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
    Write-Host "Starting container..." -ForegroundColor Green
    & docker $dockerArgs
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Container started successfully!" -ForegroundColor Green
        
        # Wait a moment for container to be ready
        Write-Host "Waiting for container to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 5
        
        # Check container status
        $containerStatus = docker ps -a --filter "name=tms-api" --format "{{.Status}}"
        Write-Host "Container status: $containerStatus" -ForegroundColor Cyan
        
        # Show container logs
        Write-Host "`nContainer logs:" -ForegroundColor Yellow
        docker logs tms-api
        
        Write-Host "`nAPI Endpoints:" -ForegroundColor Green
        Write-Host "  HTTP:  http://localhost:5000/api/Common" -ForegroundColor Cyan
        Write-Host "  HTTPS: https://localhost:5001/api/Common" -ForegroundColor Cyan
        Write-Host "`nImportant Notes:" -ForegroundColor Yellow
        Write-Host "  - HTTP should work immediately: http://localhost:5000/api/Common" -ForegroundColor White
        Write-Host "  - HTTPS requires a certificate. If it doesn't work, use HTTP instead." -ForegroundColor White
        Write-Host "  - Check container logs above for any HTTPS/certificate errors." -ForegroundColor White
        Write-Host "`nTroubleshooting:" -ForegroundColor Yellow
        Write-Host "  - If HTTPS fails, the app is still accessible via HTTP" -ForegroundColor Gray
        Write-Host "  - To check if container is running: docker ps" -ForegroundColor Gray
        Write-Host "  - To view logs: docker logs tms-api" -ForegroundColor Gray
    } else {
        Write-Host "Failed to start container. Check logs with: docker logs tms-api" -ForegroundColor Red
    }
} else {
    Write-Host "Build failed. Check the error messages above." -ForegroundColor Red
}

# Keep window open
Write-Host ""
Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host
