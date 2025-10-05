# Quick MySQL Setup - 3 Simple Steps

## Step 1: Create Database (30 seconds)

Open PowerShell and run:

```powershell
# Connect to MySQL (enter your password when prompted)
mysql -u root -p
```

Then copy-paste this:

```sql
CREATE DATABASE syntrix;
USE syntrix;
EXIT;
```

## Step 2: Import Tables (1 minute)

```powershell
# Import the schema
mysql -u root -p syntrix < "C:\vs projects\syntrix2\backend\database\schema.sql"
```

Enter your password when prompted.

## Step 3: Configure Backend (30 seconds)

Create `.env` file in `backend` folder:

```powershell
cd "C:\vs projects\syntrix2\backend"
New-Item -Path .env -ItemType File
```

Add this content to `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=syntrix
PORT=4000
JWT_SECRET=syntrix-secret-key-2025
```

**Replace `your_mysql_password_here` with your actual MySQL password!**

## That's it! Now start the server:

```powershell
cd "C:\vs projects\syntrix2\backend"
node index.js
```

You should see:
```
✅ MySQL Database Connected Successfully
🚀 Syntrix API Server running on http://localhost:4000
```

## Default Login

After setup, use these credentials:
- Email: `admin@syntrix.com`
- Password: `admin123`

---

## Troubleshooting

**"mysql: command not found"**
- Add MySQL to PATH: `C:\Program Files\MySQL\MySQL Server 8.0\bin`
- Or use full path: `"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p`

**"Access denied"**
- Check your MySQL password in `.env` file

**"Unknown database 'syntrix'"**
- Run Step 1 again to create the database
