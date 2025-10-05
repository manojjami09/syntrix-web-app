# Step-by-Step Commands to Deploy Syntrix

## ✅ Prerequisites Check
Run these first to ensure you have everything:

```powershell
# Check Node.js (should be 16+)
node --version

# Check npm
npm --version

# Check git
git --version
```

If any are missing, install them first!

---

## 📦 Step 1: Prepare Your Code (5 minutes)

Run these commands in PowerShell:

```powershell
# Navigate to project root
cd "C:\vs projects\syntrix2"

# Install all dependencies
cd frontend
npm install

cd ../backend
npm install

cd ..
```

---

## 🏗️ Step 2: Build Frontend Locally (2 minutes)

Test that frontend builds successfully:

```powershell
cd frontend
npm run build
```

✅ **Success**: You should see `dist` folder created  
❌ **Error**: Check console and fix any errors

---

## 🔐 Step 3: Initialize Git Repository (if not done)

```powershell
# Go to project root
cd "C:\vs projects\syntrix2"

# Initialize git (skip if already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Ready for deployment"
```

---

## 🚀 Step 4: Create GitHub Repository

**Do this in your browser:**

1. Go to https://github.com
2. Click "+" → "New repository"
3. Name: `syntrix2` (or any name)
4. Description: "College Management System"
5. Keep it **Public** (or Private if you prefer)
6. **Don't** initialize with README
7. Click "Create repository"

**Then run these commands:**

```powershell
# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/syntrix2.git

# Push code to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Step 5: Deploy Backend to Railway

### A. Sign Up & Create Project

1. **Go to**: https://railway.app
2. **Click**: "Start a New Project"
3. **Login**: With GitHub
4. **Click**: "Deploy from GitHub repo"
5. **Select**: Your `syntrix2` repository
6. **Wait**: Railway detects your project

### B. Configure Backend

1. **Click** on your service card
2. **Settings** tab:
   - **Root Directory**: `backend`
   - **Start Command**: `node index.js`
3. **Variables** tab → **New Variable**:
   ```
   PORT = 4000
   JWT_SECRET = your_super_secret_random_string_here_change_this
   NODE_ENV = production
   ```
4. **Click** "Deploy"
5. **Wait** 2-3 minutes
6. **Copy** your Railway URL (e.g., `https://syntrix-production.up.railway.app`)

---

## 🔗 Step 6: Update Frontend API URL

**Run this command** (replace YOUR_RAILWAY_URL):

```powershell
cd "C:\vs projects\syntrix2\frontend\src\services"
notepad api.js
```

**Change this line:**
```javascript
baseURL: 'http://localhost:4000/api',
```

**To this:**
```javascript
baseURL: 'https://YOUR_RAILWAY_URL.railway.app/api',
```

**Save and commit:**
```powershell
git add .
git commit -m "Updated API URL for production"
git push origin main
```

---

## 🌟 Step 7: Deploy Frontend to Vercel

### Option A: Using Vercel CLI (Recommended)

**Install Vercel CLI:**
```powershell
npm install -g vercel
```

**Deploy:**
```powershell
cd "C:\vs projects\syntrix2\frontend"

# Login to Vercel (opens browser)
vercel login

# Deploy to production
vercel --prod
```

**Follow the prompts:**
- Set up and deploy? **Yes**
- Which scope? **Your account**
- Link to existing project? **No**
- What's your project name? **syntrix**
- In which directory? **.**
- Want to override settings? **No**

**Done!** Vercel gives you a URL like: `https://syntrix.vercel.app`

### Option B: Using Vercel Website

1. **Go to**: https://vercel.com
2. **Login**: With GitHub
3. **Click**: "Add New..." → "Project"
4. **Import**: Your `syntrix2` repository
5. **Configure**:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. **Click**: "Deploy"
7. **Wait**: 2-3 minutes

**Done!** You get your live URL!

---

## ✅ Step 8: Test Your Live App

1. **Visit** your Vercel URL
2. **Sign up** for a new account
3. **Test features**:
   - Login
   - Lost & Found
   - Events
   - Canteen
   - Resources
   - Schedule
4. **Check** browser console for errors (F12)

---

## 🎉 You're Live!

**Your URLs:**
- Frontend: `https://syntrix.vercel.app` (or your custom URL)
- Backend: `https://syntrix-production.railway.app`

**Share with:**
- College students
- Faculty members  
- Friends

---

## 🔄 Future Updates

Whenever you make changes:

```powershell
cd "C:\vs projects\syntrix2"

# Make your changes to code

# Commit and push
git add .
git commit -m "Updated feature X"
git push origin main
```

**Both Railway and Vercel auto-deploy!** ✨

For immediate deploy:
```powershell
cd frontend
vercel --prod
```

---

## 🐛 Troubleshooting

### Railway Backend Issues

**Check logs:**
1. Go to Railway dashboard
2. Click your service
3. Click "Deployments"
4. Click latest deployment
5. See logs for errors

**Common fixes:**
- Ensure `node index.js` is start command
- Check environment variables are set
- Verify `backend` is root directory

### Vercel Frontend Issues

**Check deployment logs:**
1. Go to Vercel dashboard
2. Click your project
3. Click "Deployments"
4. Click latest deployment
5. See build logs

**Common fixes:**
- Ensure `frontend` is root directory
- Check `npm run build` works locally
- Verify API URL is correct

### API Connection Issues

**If frontend can't reach backend:**
1. Check API URL in `api.js` is correct
2. Ensure Railway backend is running
3. Check browser console for CORS errors
4. Verify Railway URL is accessible

---

## 💡 Pro Tips

1. **Custom Domain**: Buy domain, add to Vercel settings
2. **MySQL**: Add MySQL to Railway for data persistence
3. **Monitoring**: Use UptimeRobot.com (free)
4. **Analytics**: Add Google Analytics
5. **SSL**: Both platforms provide free HTTPS

---

## 📞 Need Help?

Common issues:
- **401 errors**: Sign up first, no pre-existing accounts in IN-MEMORY mode
- **CORS errors**: Update backend CORS settings
- **Build fails**: Clear node_modules, reinstall
- **500 errors**: Check Railway backend logs

---

**Start with Step 1 and work your way through!**

Good luck with your deployment! 🚀
