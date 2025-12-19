# Create distribution package
Write-Host "Creating distribution package..." -ForegroundColor Green

# Create dist folder if it doesn't exist
if (-not (Test-Path "dist")) {
    New-Item -ItemType Directory -Path "dist" | Out-Null
}

# Copy main files
Write-Host "Copying files..." -ForegroundColor Cyan
Copy-Item "index.html" -Destination "dist\" -Force
Copy-Item "README.md" -Destination "dist\" -Force

# Copy folders
$folders = @("css", "js", "assets")
foreach ($folder in $folders) {
    if (Test-Path $folder) {
        Write-Host "Copying $folder..." -ForegroundColor Cyan
        Copy-Item $folder -Destination "dist\" -Recurse -Force
    }
}

Write-Host ""
Write-Host "Distribution package created successfully!" -ForegroundColor Green
Write-Host "Location: dist\" -ForegroundColor Cyan
Write-Host ""
Write-Host "You can now distribute the 'dist' folder to end users." -ForegroundColor Yellow
