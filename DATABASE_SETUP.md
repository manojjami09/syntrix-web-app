# Syntrix MySQL Database Setup Guide

## Prerequisites
- MySQL Server installed (MySQL 5.7+ or MySQL 8.0+)
- MySQL running on localhost:3306 (default port)

## Step 1: Install MySQL (if not already installed)

### Windows
1. Download MySQL Installer from: https://dev.mysql.com/downloads/installer/
2. Run the installer and choose "Developer Default"
3. Set root password during installation
4. Complete the installation

### Verify MySQL is running
```powershell
# Check if MySQL service is running
Get-Service MySQL*

# If not running, start it
Start-Service MySQL80  # or your MySQL service name
```

## Step 2: Create Database and Tables

### Method 1: Using MySQL Command Line
```powershell
# Connect to MySQL
mysql -u root -p

# Enter your root password when prompted
# Then run these commands:
```

```sql
CREATE DATABASE syntrix;
USE syntrix;
SOURCE C:/vs projects/syntrix2/backend/database/schema.sql;
EXIT;
```

### Method 2: Using MySQL Workbench (GUI)
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Click "File" → "Open SQL Script"
4. Navigate to: `C:\vs projects\syntrix2\backend\database\schema.sql`
5. Click "Execute" (lightning bolt icon)

### Method 3: Using PowerShell (Quick Setup)
```powershell
# Navigate to backend directory
cd "C:\vs projects\syntrix2\backend"

# Import schema (will prompt for password)
Get-Content "database/schema.sql" | mysql -u root -p
```

## Step 3: Configure Database Connection

1. Create `.env` file in the backend folder:
```powershell
cd "C:\vs projects\syntrix2\backend"
Copy-Item .env.example .env
```

2. Edit `.env` file and update with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=syntrix
PORT=4000
JWT_SECRET=syntrix-secret-key-2025
```

## Step 4: Verify Database Setup

### Check if tables were created:
```sql
USE syntrix;
SHOW TABLES;

-- You should see:
-- canteen
-- events
-- lostfound
-- posts
-- resources
-- schedules
-- users
```

### Check sample data:
```sql
-- Check canteen menu items
SELECT * FROM canteen;

-- Check schedules
SELECT * FROM schedules WHERE section = 'A';

-- Check users (should have 1 admin user)
SELECT id, name, email, roll, section FROM users;
```

## Step 5: Start the Backend Server

```powershell
cd "C:\vs projects\syntrix2\backend"
node index.js
```

You should see:
```
✅ MySQL Database Connected Successfully
🚀 Syntrix API Server running on http://localhost:4000
📊 Database: MySQL (Connected ✅)
```

## Troubleshooting

### Issue: "Access denied for user 'root'@'localhost'"
**Solution:** Check your MySQL password in `.env` file

### Issue: "Unknown database 'syntrix'"
**Solution:** Run the schema.sql file to create the database:
```powershell
mysql -u root -p < backend/database/schema.sql
```

### Issue: "Can't connect to MySQL server"
**Solution:** Start MySQL service:
```powershell
Start-Service MySQL80
```

### Issue: "Table doesn't exist"
**Solution:** Re-run the schema.sql file to create all tables

### Issue: MySQL service not found
**Solution:** Find your MySQL service name:
```powershell
Get-Service | Where-Object {$_.DisplayName -like "*MySQL*"}
```

## Default Test Account

After running schema.sql, you'll have a default admin account:
- **Email:** admin@syntrix.com
- **Password:** admin123
- **Roll:** ADMIN001

## Database Schema Overview

### Tables Created:
1. **users** - User accounts with authentication
2. **lostfound** - Lost and found items
3. **canteen** - Canteen menu items with ratings
4. **events** - College events
5. **resources** - Study materials and resources
6. **schedules** - Class schedules by section
7. **posts** - User posts for social features

### Sample Data Included:
- 15 canteen menu items
- Schedule for section 'A' (Monday-Friday)
- 1 admin user account

## Next Steps

1. ✅ Install MySQL
2. ✅ Create database and tables using schema.sql
3. ✅ Configure .env file with credentials
4. ✅ Start backend server
5. ✅ Test signup/login on frontend
6. ✅ Your data will now persist across server restarts!

## Need Help?

Common MySQL Commands:
```sql
-- Show all databases
SHOW DATABASES;

-- Use syntrix database
USE syntrix;

-- Show all tables
SHOW TABLES;

-- Describe table structure
DESCRIBE users;

-- Count records
SELECT COUNT(*) FROM users;

-- Clear all data from a table
TRUNCATE TABLE lostfound;

-- Drop and recreate database
DROP DATABASE syntrix;
CREATE DATABASE syntrix;
```
