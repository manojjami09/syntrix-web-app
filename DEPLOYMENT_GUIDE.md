# 🚀 Syntrix Deployment Guide

Complete guide to deploy your Syntrix college management application to production.

## 📋 Pre-Deployment Checklist

### 1. ✅ Verify Everything Works Locally
- [ ] Backend running on http://localhost:4000
- [ ] Frontend running on http://localhost:5174
- [ ] All features working (Login, Events, Lost & Found, Canteen, Resources, Schedule)
- [ ] No console errors

### 2. ✅ Prepare for Production
- [ ] Set up MySQL database (or use in-memory mode)
- [ ] Configure environment variables
- [ ] Build frontend for production
- [ ] Test production build locally

---

## 🌐 Deployment Options

### Option 1: Deploy to Vercel + Railway (Recommended - Easiest)

**Best for:** Free hosting, automatic deployments, easy setup

#### Frontend on Vercel (Free)

1. **Install Vercel CLI**
   ```powershell
   npm install -g vercel
   ```

2. **Prepare Frontend**
   ```powershell
   cd frontend
   npm run build
   ```

3. **Deploy to Vercel**
   ```powershell
   vercel
   ```
   - Follow prompts
   - Select "frontend" folder
   - Deploy!

4. **Update API URL**
   After deploying backend, update `frontend/src/services/api.js`:
   ```javascript
   baseURL: 'https://your-backend-url.railway.app/api'
   ```

#### Backend on Railway (Free)

1. **Go to** [Railway.app](https://railway.app)
2. **Sign up** with GitHub
3. **New Project** → Deploy from GitHub repo
4. **Add MySQL Database** (optional)
   - Click "+ New" → Database → MySQL
   - Copy connection details
5. **Set Environment Variables**
   ```
   PORT=4000
   JWT_SECRET=your_super_secret_key_here
   DB_HOST=mysql_host (if using MySQL)
   DB_USER=mysql_user
   DB_PASSWORD=mysql_password
   DB_NAME=syntrix
   ```
6. **Deploy** - Railway auto-deploys on git push

---

### Option 2: Deploy to Netlify + Render

**Best for:** Alternative free hosting

#### Frontend on Netlify

1. **Go to** [Netlify.com](https://netlify.com)
2. **Drag & Drop** your `frontend/dist` folder after running:
   ```powershell
   cd frontend
   npm run build
   ```
3. **Done!** - Get a live URL instantly

#### Backend on Render

1. **Go to** [Render.com](https://render.com)
2. **New Web Service** → Connect GitHub
3. **Configure**:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && node index.js`
4. **Add Environment Variables** (same as Railway)
5. **Deploy**

---

### Option 3: Deploy to Heroku (Classic)

**Best for:** Established platform, lots of documentation

#### Steps

1. **Install Heroku CLI**
   ```powershell
   npm install -g heroku
   ```

2. **Login**
   ```powershell
   heroku login
   ```

3. **Create Apps**
   ```powershell
   # Backend
   heroku create syntrix-backend
   
   # Frontend
   heroku create syntrix-frontend
   ```

4. **Deploy Backend**
   ```powershell
   cd backend
   git init
   heroku git:remote -a syntrix-backend
   git add .
   git commit -m "Deploy backend"
   git push heroku main
   ```

5. **Set Environment Variables**
   ```powershell
   heroku config:set JWT_SECRET=your_secret_key
   ```

6. **Deploy Frontend** (similar process)

---

### Option 4: Self-Hosting (VPS)

**Best for:** Full control, can use any provider (DigitalOcean, AWS, Azure)

#### Requirements
- Ubuntu/Linux VPS
- Node.js 18+
- Nginx
- MySQL (optional)
- Domain name (optional)

#### Steps

1. **SSH into your server**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install MySQL** (optional)
   ```bash
   sudo apt install mysql-server
   ```

4. **Clone Your Project**
   ```bash
   git clone https://github.com/yourusername/syntrix2.git
   cd syntrix2
   ```

5. **Set up Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file
   nano .env
   ```
   
   Add:
   ```
   PORT=4000
   JWT_SECRET=your_secret_key
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=syntrix
   ```

6. **Set up MySQL Database**
   ```bash
   mysql -u root -p
   CREATE DATABASE syntrix;
   USE syntrix;
   SOURCE database/schema.sql;
   EXIT;
   ```

7. **Install PM2** (keeps server running)
   ```bash
   npm install -g pm2
   pm2 start index.js --name syntrix-backend
   pm2 startup
   pm2 save
   ```

8. **Build Frontend**
   ```bash
   cd ../frontend
   npm install
   npm run build
   ```

9. **Install Nginx**
   ```bash
   sudo apt install nginx
   ```

10. **Configure Nginx**
    ```bash
    sudo nano /etc/nginx/sites-available/syntrix
    ```
    
    Add:
    ```nginx
    server {
        listen 80;
        server_name your-domain.com;
        
        # Frontend
        location / {
            root /path/to/syntrix2/frontend/dist;
            try_files $uri $uri/ /index.html;
        }
        
        # Backend API
        location /api {
            proxy_pass http://localhost:4000;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_cache_bypass $http_upgrade;
        }
    }
    ```

11. **Enable Site**
    ```bash
    sudo ln -s /etc/nginx/sites-available/syntrix /etc/nginx/sites-enabled/
    sudo nginx -t
    sudo systemctl restart nginx
    ```

12. **Set up SSL** (HTTPS) with Let's Encrypt
    ```bash
    sudo apt install certbot python3-certbot-nginx
    sudo certbot --nginx -d your-domain.com
    ```

---

## 🔧 Production Configuration

### Update Frontend API URL

**File:** `frontend/src/services/api.js`

```javascript
const api = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 5000,
})
```

**Create:** `frontend/.env.production`
```
VITE_API_URL=https://your-backend-url.com/api
```

### Backend Environment Variables

**Required:**
```env
PORT=4000
JWT_SECRET=super_secret_key_change_this_in_production
NODE_ENV=production

# If using MySQL
DB_HOST=your_mysql_host
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=syntrix
```

---

## 📦 Build Commands

### Frontend Build
```powershell
cd frontend
npm install
npm run build
```
Output: `frontend/dist/` folder

### Backend Preparation
```powershell
cd backend
npm install --production
```

---

## 🔒 Security Checklist

Before going live:

- [ ] Change JWT_SECRET to a strong random string
- [ ] Enable CORS only for your frontend domain
- [ ] Use HTTPS (SSL certificate)
- [ ] Set up MySQL with strong password (if using)
- [ ] Enable rate limiting on API endpoints
- [ ] Add helmet.js for security headers
- [ ] Validate all user inputs
- [ ] Set up backup system for database

### Add Security to Backend

**Install security packages:**
```powershell
cd backend
npm install helmet cors express-rate-limit
```

**Update `backend/index.js`:**
```javascript
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

// Add after creating express app
app.use(helmet())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})
app.use('/api/', limiter)

// Update CORS
const cors = require('cors')
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}))
```

---

## 🎯 Quick Start - Recommended Path

### For Beginners: Use Vercel + Railway

**Time: ~30 minutes**

1. **Deploy Backend to Railway**
   - Sign up at railway.app
   - New Project → Deploy from GitHub
   - Add environment variables
   - Get backend URL

2. **Update Frontend API URL**
   - Edit `frontend/src/services/api.js`
   - Replace localhost with Railway URL

3. **Deploy Frontend to Vercel**
   - Sign up at vercel.com
   - Import GitHub repository
   - Select `frontend` folder
   - Deploy!

4. **Done!** 🎉
   - Frontend: `https://syntrix.vercel.app`
   - Backend: `https://syntrix.railway.app`

---

## 📱 After Deployment

### Test Your Live Site

1. **Visit your frontend URL**
2. **Sign up** for a new account
3. **Test all features:**
   - ✅ Authentication (Signup/Login)
   - ✅ Lost & Found (Add/Delete items)
   - ✅ Events (Add/Delete events)
   - ✅ Canteen (Add/Delete menu items)
   - ✅ Resources (Upload/Delete resources)
   - ✅ Schedule (Add/Delete activities)

### Share Your Application

Your Syntrix application is now live! Share it with:
- College students
- Faculty members
- Campus community

---

## 🐛 Troubleshooting

### Backend Issues

**Issue:** 500 errors
- Check environment variables
- Check database connection
- View server logs

**Issue:** CORS errors
- Update CORS settings in backend
- Add frontend URL to allowed origins

### Frontend Issues

**Issue:** API calls failing
- Verify API URL in `api.js`
- Check network tab in browser
- Ensure backend is running

**Issue:** Build errors
- Run `npm install` again
- Clear `node_modules` and reinstall
- Check for syntax errors

---

## 📊 Monitoring & Maintenance

### Set Up Monitoring

**Recommended Tools:**
- **Uptime:** UptimeRobot (free)
- **Errors:** Sentry (free tier)
- **Analytics:** Google Analytics
- **Logs:** Railway/Render built-in logs

### Regular Maintenance

- [ ] Monitor error logs daily
- [ ] Back up database weekly
- [ ] Update dependencies monthly
- [ ] Review security advisories
- [ ] Test all features after updates

---

## 💰 Cost Comparison

| Platform | Frontend | Backend | Database | Total/Month |
|----------|----------|---------|----------|-------------|
| Vercel + Railway | Free | Free | In-Memory | $0 |
| Vercel + Railway + MySQL | Free | Free | $5 | $5 |
| Netlify + Render | Free | Free | In-Memory | $0 |
| Heroku | $7 | $7 | $9 | $23 |
| VPS (DigitalOcean) | Included | Included | Included | $6+ |

**Recommendation:** Start with Vercel + Railway (free), upgrade as needed.

---

## 🚀 Next Steps

1. Choose your deployment platform
2. Follow the steps for that platform
3. Deploy backend first, get URL
4. Update frontend API URL
5. Deploy frontend
6. Test everything
7. Share with users!

---

## 📞 Support

If you need help:
1. Check the troubleshooting section above
2. Review platform-specific documentation
3. Check browser console for errors
4. Review server logs

---

**Good luck with your deployment! 🎉**

Your Syntrix application is ready to serve your college community!
