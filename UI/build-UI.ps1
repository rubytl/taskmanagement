# PowerShell script to build and run the frontend Docker container

param(
    [string]$ApiBaseUrl = "http://localhost:5000"
)

# Navigate to UI directory
Set-Location $PSScriptRoot

# If API base URL not provided, prompt user
if ($ApiBaseUrl -eq "http://localhost:5000") {
    Write-Host "API Base URL Configuration" -ForegroundColor Cyan
    Write-Host "Press Enter to use default: http://localhost:5000" -ForegroundColor Gray
    $userInput = Read-Host "Enter VITE_API_BASE_URL"
    if (-not [string]::IsNullOrWhiteSpace($userInput)) {
        $ApiBaseUrl = $userInput
    }
}

# Build the Docker image
Write-Host "Building Docker image with VITE_API_BASE_URL=$ApiBaseUrl..." -ForegroundColor Green
docker build --build-arg VITE_API_BASE_URL=$ApiBaseUrl -t task-management-frontend .

if ($LASTEXITCODE -eq 0) {
    Write-Host "Build successful!" -ForegroundColor Green
    
    # Stop and remove existing container if it exists
    Write-Host "Stopping existing container (if any)..." -ForegroundColor Yellow
    docker stop tms-frontend 2>$null
    docker rm tms-frontend 2>$null
    
    # Run the container
    Write-Host "Starting container..." -ForegroundColor Green
    docker run -d -p 8080:80 --name tms-frontend task-management-frontend
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Container started successfully!" -ForegroundColor Green
        Write-Host "Frontend is available at: http://localhost:8080" -ForegroundColor Cyan
        
        # Wait a moment for container to be ready, then open browser
        Write-Host "Waiting for container to be ready..." -ForegroundColor Yellow
        Start-Sleep -Seconds 2
        
        Write-Host "Opening browser..." -ForegroundColor Yellow
        Start-Process "http://localhost:8080"
    } else {
        Write-Host "Failed to start container. Check logs with: docker logs tms-frontend" -ForegroundColor Red
    }
} else {
    Write-Host "Build failed. Check the error messages above." -ForegroundColor Red
}

# Keep window open
Write-Host ""
Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host
