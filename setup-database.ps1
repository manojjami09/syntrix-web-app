# Quick MySQL Database Setup Script for Syntrix
# Run this in PowerShell as Administrator

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Syntrix MySQL Setup Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check if MySQL is installed
Write-Host "Checking MySQL installation..." -ForegroundColor Yellow
$mysqlService = Get-Service | Where-Object {$_.DisplayName -like "*MySQL*"}

if (-not $mysqlService) {
    Write-Host "❌ MySQL is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install MySQL from: https://dev.mysql.com/downloads/installer/" -ForegroundColor Yellow
    Write-Host ""
    pause
    exit
}

# Check if MySQL is running
Write-Host "✅ MySQL found: $($mysqlService.DisplayName)" -ForegroundColor Green

if ($mysqlService.Status -ne "Running") {
    Write-Host "MySQL service is not running. Starting..." -ForegroundColor Yellow
    Start-Service $mysqlService.Name
    Start-Sleep -Seconds 2
}

Write-Host "✅ MySQL service is running" -ForegroundColor Green
Write-Host ""

# Get MySQL credentials
Write-Host "Enter your MySQL credentials:" -ForegroundColor Cyan
$username = Read-Host "MySQL Username (default: root)"
if ([string]::IsNullOrWhiteSpace($username)) {
    $username = "root"
}

$password = Read-Host "MySQL Password" -AsSecureString
$passwordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
)

Write-Host ""
Write-Host "Setting up Syntrix database..." -ForegroundColor Yellow

# Navigate to backend directory
$backendPath = "C:\vs projects\syntrix2\backend"
Set-Location $backendPath

# Import schema
try {
    Write-Host "Creating database and tables..." -ForegroundColor Yellow
    
    # Use mysql command to import schema
    $schemaPath = Join-Path $backendPath "database\schema.sql"
    
    if (Test-Path $schemaPath) {
        # Create temporary password file
        $tempFile = [System.IO.Path]::GetTempFileName()
        "[client]`npassword=$passwordPlain" | Out-File -FilePath $tempFile -Encoding ASCII
        
        # Run mysql command
        $mysqlCmd = "mysql --defaults-extra-file=`"$tempFile`" -u $username < `"$schemaPath`""
        Invoke-Expression $mysqlCmd
        
        # Remove temp file
        Remove-Item $tempFile -Force
        
        Write-Host "✅ Database and tables created successfully!" -ForegroundColor Green
    } else {
        Write-Host "❌ Schema file not found at: $schemaPath" -ForegroundColor Red
        pause
        exit
    }
} catch {
    Write-Host "❌ Error setting up database: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please run this command manually:" -ForegroundColor Yellow
    Write-Host "mysql -u $username -p < backend\database\schema.sql" -ForegroundColor White
    Write-Host ""
    pause
    exit
}

Write-Host ""
Write-Host "Creating .env file..." -ForegroundColor Yellow

# Create .env file
$envContent = @"
# MySQL Database Configuration
DB_HOST=localhost
DB_USER=$username
DB_PASSWORD=$passwordPlain
DB_NAME=syntrix

# Server Configuration
PORT=4000

# JWT Secret (Change this in production!)
JWT_SECRET=syntrix-secret-key-2025
"@

$envPath = Join-Path $backendPath ".env"
$envContent | Out-File -FilePath $envPath -Encoding UTF8

Write-Host "✅ .env file created successfully!" -ForegroundColor Green
Write-Host ""

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Setup Complete! ✅" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Database 'syntrix' has been created with:" -ForegroundColor White
Write-Host "  • 7 tables (users, lostfound, canteen, events, resources, schedules, posts)" -ForegroundColor White
Write-Host "  • 15 canteen menu items" -ForegroundColor White
Write-Host "  • Sample schedules for section A" -ForegroundColor White
Write-Host "  • Default admin account" -ForegroundColor White
Write-Host ""
Write-Host "Default Login Credentials:" -ForegroundColor Cyan
Write-Host "  Email: admin@syntrix.com" -ForegroundColor Yellow
Write-Host "  Password: admin123" -ForegroundColor Yellow
Write-Host ""
Write-Host "To start the server, run:" -ForegroundColor Cyan
Write-Host "  cd 'C:\vs projects\syntrix2\backend'" -ForegroundColor White
Write-Host "  node index.js" -ForegroundColor White
Write-Host ""
Write-Host "To test database connection:" -ForegroundColor Cyan
Write-Host "  mysql -u $username -p -e 'USE syntrix; SHOW TABLES;'" -ForegroundColor White
Write-Host ""

pause
