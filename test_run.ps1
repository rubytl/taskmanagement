# PowerShell script to run tests in the UI directory

param(
    [switch]$Watch = $false,
    [switch]$Coverage = $false
)

$scriptRoot = $PSScriptRoot
$uiPath = Join-Path $scriptRoot "UI"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Task Management UI - Test Runner" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to UI directory
Set-Location $uiPath

# Check if yarn is available
Write-Host "Checking for yarn..." -ForegroundColor Yellow
$yarnCheck = Get-Command yarn -ErrorAction SilentlyContinue
if (-not $yarnCheck) {
    Write-Host "Error: yarn is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install yarn: npm install -g yarn" -ForegroundColor Yellow
    Set-Location $scriptRoot
    Write-Host ""
    Write-Host "Press Enter to exit..." -ForegroundColor Gray
    Read-Host
    exit 1
}

Write-Host "yarn found!" -ForegroundColor Green
Write-Host ""

# Check if node_modules exists, if not install dependencies
if (-not (Test-Path "node_modules")) {
    Write-Host "node_modules not found. Installing dependencies..." -ForegroundColor Yellow
    yarn install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install dependencies. Check the error messages above." -ForegroundColor Red
        Set-Location $scriptRoot
        Write-Host ""
        Write-Host "Press Enter to exit..." -ForegroundColor Gray
        Read-Host
        exit 1
    }
    Write-Host ""
}

# Determine which test command to run
$testCommand = "test"
if ($Watch) {
    $testCommand = "test:watch"
    Write-Host "Running tests in watch mode..." -ForegroundColor Green
} elseif ($Coverage) {
    $testCommand = "test:coverage"
    Write-Host "Running tests with coverage..." -ForegroundColor Green
} else {
    Write-Host "Running tests..." -ForegroundColor Green
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Run the tests
yarn $testCommand

$testExitCode = $LASTEXITCODE

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan

# Return to original directory
Set-Location $scriptRoot

# Display results
if ($testExitCode -eq 0) {
    Write-Host "Tests completed successfully!" -ForegroundColor Green
} else {
    Write-Host "Tests failed or encountered errors." -ForegroundColor Red
    Write-Host "Exit code: $testExitCode" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Usage:" -ForegroundColor Cyan
Write-Host "  .\test_run.ps1              - Run tests once" -ForegroundColor White
Write-Host "  .\test_run.ps1 -Watch       - Run tests in watch mode" -ForegroundColor White
Write-Host "  .\test_run.ps1 -Coverage    - Run tests with coverage report" -ForegroundColor White
Write-Host ""

# Keep window open
Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host

exit $testExitCode
