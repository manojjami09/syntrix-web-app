# 🚀 Quick Deploy to Vercel + Railway

## Step-by-Step (30 Minutes)

### Part 1: Deploy Backend (Railway)

1. **Go to** https://railway.app

2. **Sign Up** with GitHub

3. **New Project** → "Deploy from GitHub repo"
   - Select your `syntrix2` repository
   - Railway auto-detects Node.js

4. **Configure Settings**
   - Click on your service
   - Settings → Root Directory: `backend`
   - Settings → Start Command: `node index.js`

5. **Add Environment Variables**
   - Variables tab → Add the following:
   ```
   PORT=4000
   JWT_SECRET=change_this_to_a_random_secure_string_in_production
   NODE_ENV=production
   ```

6. **Optional: Add MySQL Database**
   - Click "+ New" → Database → MySQL
   - Copy the connection URL
   - Add these variables:
   ```
   DB_HOST=your_mysql_host
   DB_USER=your_mysql_user  
   DB_PASSWORD=your_mysql_password
   DB_NAME=syntrix
   ```
   - Run schema: Connect to MySQL and run `backend/database/schema.sql`

7. **Deploy**
   - Railway auto-deploys
   - Wait 2-3 minutes
   - Copy your backend URL (e.g., `https://syntrix-production.up.railway.app`)

---

### Part 2: Update Frontend API URL

1. **Edit** `frontend/src/services/api.js`

2. **Change baseURL**:
   ```javascript
   const api = axios.create({
     baseURL: 'https://YOUR-RAILWAY-URL.railway.app/api',  // ← Paste your Railway URL here
     timeout: 5000,
   })
   ```

3. **Save the file**

---

### Part 3: Deploy Frontend (Vercel)

#### Option A: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```powershell
   npm install -g vercel
   ```

2. **Build Frontend**
   ```powershell
   cd frontend
   npm install
   npm run build
   ```

3. **Deploy**
   ```powershell
   vercel
   ```
   - Login with GitHub/Email
   - Follow prompts:
     - Set up and deploy? **Y**
     - Which scope? Choose your account
     - Link to existing project? **N**
     - Project name? `syntrix` (or any name)
     - In which directory? `./` (current)
     - Override settings? **N**

4. **Production Deploy**
   ```powershell
   vercel --prod
   ```

5. **Done!** You'll get a URL like: `https://syntrix.vercel.app`

#### Option B: Using Vercel Website

1. **Go to** https://vercel.com

2. **Sign Up** with GitHub

3. **Import Project**
   - New Project → Import Git Repository
   - Select `syntrix2` repo
   - Click Import

4. **Configure**
   - Framework Preset: **Vite**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. **Environment Variables** (if needed)
   - Add: `VITE_API_URL` = `https://your-railway-url.railway.app/api`

6. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get your live URL!

---

### Part 4: Test Your Live Application

1. **Visit Your Frontend URL**
   - e.g., `https://syntrix.vercel.app`

2. **Sign Up** for a new account
   - Name, Email, Password
   - Test registration works

3. **Test All Features**
   - ✅ Login
   - ✅ Lost & Found (Add/Delete)
   - ✅ Events (Add/Delete)
   - ✅ Canteen (Add/Delete)
   - ✅ Resources (Upload/Delete)
   - ✅ Schedule (Add/Delete)

4. **Check Browser Console**
   - F12 → Console
   - Should have no errors

---

## 🎉 You're Live!

Your application is now accessible worldwide at:
- **Frontend**: `https://syntrix.vercel.app` (or your custom domain)
- **Backend**: `https://syntrix-production.railway.app`

### Share Your App
- With college students
- On social media
- In college WhatsApp groups

---

## 🔄 Future Updates

### To Update Your App:

**Option 1: Git Push (Automatic)**
```powershell
git add .
git commit -m "Updated features"
git push origin main
```
Both Vercel and Railway will auto-deploy! ✨

**Option 2: Manual Deploy**
```powershell
cd frontend
vercel --prod
```

---

## ⚠️ Important Notes

1. **In-Memory Mode**: If you didn't set up MySQL, data is temporary
   - User accounts lost on backend restart
   - Events, items, schedules lost on restart
   - For production, **set up MySQL** (step 6 in Part 1)

2. **Free Tier Limits**:
   - Railway: 500 hours/month (enough for 24/7)
   - Vercel: Unlimited bandwidth, 100 GB/month

3. **Custom Domain** (Optional):
   - Buy domain from Namecheap/GoDaddy
   - Add to Vercel: Settings → Domains
   - Example: `syntrix.college.edu`

---

## 🐛 Troubleshooting

### Backend Not Responding
- Check Railway logs: Dashboard → Deployments → Logs
- Verify environment variables set correctly
- Ensure start command is `node index.js`

### Frontend API Errors
- Open browser console (F12)
- Check if API URL is correct in `api.js`
- Ensure Railway backend is running
- Check CORS settings

### Build Failures
```powershell
cd frontend
rm -rf node_modules dist
npm install
npm run build
```

---

## 💡 Pro Tips

1. **Monitor Uptime**: Use UptimeRobot.com (free)
2. **Analytics**: Add Google Analytics to track users
3. **Feedback**: Add a feedback form for users
4. **Marketing**: Share on college notice boards, groups
5. **Updates**: Keep dependencies updated monthly

---

## 📞 Need Help?

Common issues and fixes:
- **CORS Error**: Update backend CORS to allow your Vercel domain
- **401 Errors**: Sign up first, accounts don't persist without MySQL
- **500 Errors**: Check backend logs on Railway
- **Build Failed**: Clear cache, reinstall dependencies

---

**Congratulations on deploying Syntrix! 🎊**

Your college management platform is now live and ready to serve students!
