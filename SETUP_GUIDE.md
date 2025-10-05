# Syntrix Setup Guide

Complete step-by-step guide to get Syntrix running on your machine.

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js** version 16 or higher ([Download](https://nodejs.org/))
- [ ] **npm** (comes with Node.js)
- [ ] **Git** (optional, for version control)
- [ ] A code editor like **VS Code**
- [ ] Two terminal windows or tabs

### Verify Installation

Open PowerShell and run:

```powershell
node --version   # Should show v16.x.x or higher
npm --version    # Should show 8.x.x or higher
```

---

## 🔧 Installation Steps

### Step 1: Navigate to Project

```powershell
cd "c:\vs projects\syntrix2"
```

### Step 2: Install Backend Dependencies

Open your first terminal:

```powershell
cd backend
npm install
```

Expected output: Dependencies installed successfully (express, cors, body-parser)

### Step 3: Install Frontend Dependencies

Open your second terminal:

```powershell
cd frontend
npm install
```

Expected output: Dependencies installed successfully (react, vite, tailwindcss, axios, etc.)

This may take 1-2 minutes.

---

## 🚀 Running the Application

### Terminal 1: Start Backend Server

```powershell
cd backend
npm start
```

You should see:
```
Syntrix mock API running on http://localhost:4000
```

**Keep this terminal running** - do not close it.

### Terminal 2: Start Frontend Dev Server

```powershell
cd frontend
npm run dev
```

You should see something like:
```
VITE v5.x.x  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Keep this terminal running** as well.

---

## 🌐 Access the Application

1. Open your web browser
2. Go to: **http://localhost:5173**
3. You should see the Syntrix homepage with navigation menu

### Navigation Links

- **Home** - Welcome page
- **Lost & Found** - Browse and post lost/found items
- **Canteen** - View menu and availability
- **Events** - Upcoming college events
- **Resources** - Study materials and notes
- **Schedule** - Class schedules by section
- **Profile** - User profile page

---

## 🧪 Testing Features

### Test 1: View Lost & Found Items

1. Click **Lost & Found** in the navigation
2. You should see 2 sample items (Black Wallet, Found Keys)
3. Click **+ Post Item** button
4. Fill in the form and submit
5. The new item should appear in the list

### Test 2: View Canteen Menu

1. Click **Canteen**
2. You should see 2 menu items with availability status
3. Ratings are displayed for each item

### Test 3: Browse Events

1. Click **Events**
2. You should see 2 upcoming events (Tech Talk and Cultural Fest)
3. Event dates and descriptions are shown

### Test 4: Check Schedules

1. Click **Schedule**
2. Select different sections from the dropdown (A1, A2)
3. Schedule for each section is displayed

### Test 5: View User Profile

1. Click **Profile**
2. You should see a sample user profile with photo, roll number, section
3. User's posts are listed below

---

## 🔍 Troubleshooting

### Issue: "Port 4000 is already in use"

**Solution:** Another application is using port 4000.

```powershell
# Find and kill the process on port 4000 (Windows)
netstat -ano | findstr :4000
taskkill /PID <PID_NUMBER> /F
```

Then restart the backend server.

### Issue: "Port 5173 is already in use"

**Solution:** Vite will automatically use the next available port (5174, 5175, etc.)

Just use the port shown in the terminal output.

### Issue: Frontend shows "Network Error" or blank data

**Causes:**
- Backend server is not running
- Backend is running on wrong port
- CORS issue

**Solution:**
1. Make sure backend is running on port 4000
2. Check `frontend/src/services/api.js` has correct baseURL
3. Restart both servers

### Issue: "npm install" fails

**Solution:**
1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm install` again
3. If still fails, try: `npm install --legacy-peer-deps`

### Issue: Tailwind styles not loading

**Solution:**
1. Make sure `frontend/src/styles.css` is imported in `main.jsx`
2. Restart the frontend dev server
3. Clear browser cache (Ctrl + Shift + R)

---

## 📦 Project File Structure

```
syntrix2/
│
├── backend/
│   ├── index.js              # Express server with mock API
│   ├── package.json          # Backend dependencies
│   └── .env.example          # Environment variables template
│
├── frontend/
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   └── Input.jsx
│   │   ├── pages/            # Feature pages
│   │   │   ├── Home.jsx
│   │   │   ├── LostFound.jsx
│   │   │   ├── Canteen.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── Resources.jsx
│   │   │   ├── Schedule.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   └── api.js        # API client and methods
│   │   ├── App.jsx           # Main app with routing
│   │   ├── main.jsx          # Entry point
│   │   └── styles.css        # Global styles
│   ├── index.html            # HTML template
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.js        # Vite configuration
│   ├── tailwind.config.cjs   # Tailwind configuration
│   └── postcss.config.cjs    # PostCSS configuration
│
└── README.md                 # Project documentation
```

---

## 🎨 Customizing the Project

### Change API Port

**Backend:** Edit `backend/index.js`
```javascript
const port = process.env.PORT || 4000  // Change 4000 to your port
```

**Frontend:** Edit `frontend/src/services/api.js`
```javascript
baseURL: 'http://localhost:4000/api',  // Update port number
```

### Modify Mock Data

Edit `backend/index.js` and update the `db` object:

```javascript
const db = {
  lostfound: [
    // Add your sample data here
  ],
  canteen: [
    // Add menu items
  ],
  // ... etc
}
```

### Add New Components

Create new files in `frontend/src/components/`:

```powershell
cd frontend/src/components
# Create new component file
```

### Customize Tailwind Theme

Edit `frontend/tailwind.config.cjs`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
      },
    },
  },
}
```

---

## 🚢 Deployment Guide (Future)

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Build command: `npm run build`
4. Output directory: `dist`

### Backend (Render/Railway)

1. Push code to GitHub
2. Connect repository to Render/Railway
3. Start command: `npm start`
4. Add environment variables

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com)
- [React Router Docs](https://reactrouter.com)

---

## 🤝 Need Help?

- Check browser console for errors (F12)
- Check terminal output for backend errors
- Review this guide's troubleshooting section
- Check that both servers are running

---

## ✅ Setup Complete!

You now have:
- ✓ Frontend running on http://localhost:5173
- ✓ Backend running on http://localhost:4000
- ✓ All mock data loaded
- ✓ All pages accessible

**Next Steps:**
1. Integrate your UI design into the components
2. Replace mock data with real database
3. Add authentication
4. Implement file uploads
5. Add more features!

Happy coding! 🎉
