# 🚀 Quick Start - Get Syntrix Running in 5 Minutes

## Step 1: Open Two PowerShell Windows

Press `Win + X` and click "Windows PowerShell" twice to open two terminal windows.

---

## Step 2: Start the Backend (Terminal 1)

In the first terminal, type these commands **one by one**:

```powershell
cd "c:\vs projects\syntrix2\backend"
```

Press Enter. Then:

```powershell
npm install
```

Wait for it to finish (may take 1-2 minutes). Then:

```powershell
npm start
```

✅ You should see: `Syntrix mock API running on http://localhost:4000`

**Leave this terminal running!**

---

## Step 3: Start the Frontend (Terminal 2)

In the second terminal, type these commands **one by one**:

```powershell
cd "c:\vs projects\syntrix2\frontend"
```

Press Enter. Then:

```powershell
npm install
```

Wait for it to finish (may take 2-3 minutes). Then:

```powershell
npm run dev
```

✅ You should see: `Local: http://localhost:5173/`

**Leave this terminal running too!**

---

## Step 4: Open in Browser

1. Open your web browser (Chrome, Edge, Firefox)
2. Go to: **http://localhost:5173**
3. You should see the Syntrix homepage!

---

## Step 5: Test the Features

Click on each link in the navigation menu:

- **Lost & Found** - Click "+ Post Item" to add an item
- **Canteen** - See menu items with availability
- **Events** - View upcoming events
- **Resources** - Browse study materials
- **Schedule** - Select different sections (A1, A2, etc.)
- **Profile** - See user profile

---

## 🎉 You're Done!

The app is now running. Both terminals must stay open while you use the app.

---

## ⏹️ How to Stop

To stop the app:

1. Go to each terminal
2. Press `Ctrl + C`
3. Type `Y` and press Enter

---

## 🔄 How to Start Again

Later, when you want to run the app again:

**Terminal 1:**
```powershell
cd "c:\vs projects\syntrix2\backend"
npm start
```

**Terminal 2:**
```powershell
cd "c:\vs projects\syntrix2\frontend"
npm run dev
```

---

## ❓ Something Not Working?

### "npm is not recognized"
**Fix**: Install Node.js from https://nodejs.org

### Port 4000 or 5173 already in use
**Fix**: Close other apps that might be using those ports, or restart your computer

### Frontend shows blank page
**Fix**: Make sure backend is running first (Terminal 1)

### Still stuck?
Check **SETUP_GUIDE.md** for detailed help!

---

## 📝 What Next?

1. Play with the app - add items, browse features
2. Read **PROJECT_SUMMARY.md** to understand what you have
3. Read **FEATURES.md** to learn about each feature
4. Start customizing with your own design!

---

**That's it! Enjoy building Syntrix! 🎓✨**
