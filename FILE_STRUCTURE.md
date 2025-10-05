# 📁 Syntrix Project Structure

Complete visual overview of all files and folders in the project.

```
syntrix2/
│
├── 📄 README.md                    # Main project overview
├── 📄 SETUP_GUIDE.md               # Detailed setup instructions
├── 📄 FEATURES.md                  # Feature documentation
├── 📄 PROJECT_SUMMARY.md           # What's been created
├── 📄 QUICK_START.md               # 5-minute quick start
├── 📄 .gitignore                   # Git ignore rules
│
├── 📁 frontend/                    # React Frontend Application
│   │
│   ├── 📄 package.json             # Frontend dependencies
│   ├── 📄 vite.config.js           # Vite build configuration
│   ├── 📄 tailwind.config.cjs      # Tailwind CSS config
│   ├── 📄 postcss.config.cjs       # PostCSS config
│   ├── 📄 index.html               # HTML entry point
│   ├── 📄 .env.example             # Environment variables template
│   ├── 📄 README.md                # Frontend-specific docs
│   │
│   └── 📁 src/                     # Source code
│       │
│       ├── 📄 main.jsx             # React entry point
│       ├── 📄 App.jsx              # Main app with routing
│       ├── 📄 styles.css           # Global Tailwind styles
│       │
│       ├── 📁 pages/               # Feature Pages (7 files)
│       │   ├── 📄 Home.jsx         # Homepage
│       │   ├── 📄 LostFound.jsx    # Lost & Found feature ✨
│       │   ├── 📄 Canteen.jsx      # Canteen menu
│       │   ├── 📄 Events.jsx       # Events listing
│       │   ├── 📄 Resources.jsx    # Resource sharing
│       │   ├── 📄 Schedule.jsx     # Class schedules
│       │   └── 📄 Profile.jsx      # User profile
│       │
│       ├── 📁 components/          # Reusable UI Components (3 files)
│       │   ├── 📄 Button.jsx       # Button component
│       │   ├── 📄 Card.jsx         # Card container
│       │   └── 📄 Input.jsx        # Form input
│       │
│       ├── 📁 services/            # API Layer (1 file)
│       │   └── 📄 api.js           # Axios API client + methods
│       │
│       ├── 📁 context/             # React Context (1 file)
│       │   └── 📄 AuthContext.jsx  # Auth context (future)
│       │
│       └── 📁 utils/               # Utilities (2 files)
│           ├── 📄 helpers.js       # Helper functions
│           └── 📄 constants.js     # App constants
│
└── 📁 backend/                     # Express Backend API
    │
    ├── 📄 package.json             # Backend dependencies
    ├── 📄 index.js                 # Express server + API ✨
    ├── 📄 .env.example             # Environment variables
    └── 📄 README.md                # Backend-specific docs
```

---

## 📊 File Statistics

### Total Files: **40+**

| Category | Count |
|----------|-------|
| Documentation | 6 files |
| Frontend Source | 17 files |
| Frontend Config | 7 files |
| Backend | 4 files |
| Root Config | 1 file |

---

## 🎯 Key Files to Know

### Must Read First
1. **QUICK_START.md** - Get running in 5 minutes
2. **README.md** - Project overview
3. **SETUP_GUIDE.md** - Detailed setup

### For Development
4. **frontend/src/App.jsx** - Main app structure
5. **frontend/src/pages/** - All feature pages
6. **backend/index.js** - All API endpoints

### For Customization
7. **frontend/tailwind.config.cjs** - Theme colors
8. **frontend/src/services/api.js** - API methods
9. **frontend/src/utils/constants.js** - App constants

---

## 🔥 Enhanced Files (Beyond Basic)

These files have extra features implemented:

### **frontend/src/pages/LostFound.jsx** ⭐
- Form to add new items
- Uses Card, Button, Input components
- Full CRUD integration
- Enhanced UI

### **backend/index.js** ⭐
- Complete mock data for all features
- All 14 section schedules
- RESTful API endpoints
- CORS configured

### **frontend/src/services/api.js** ⭐
- Typed API methods for each feature
- Organized by feature domain
- Ready for easy integration

---

## 📦 Dependencies

### Frontend (13 packages)
- react, react-dom
- react-router-dom
- axios
- vite
- tailwindcss, autoprefixer, postcss
- @vitejs/plugin-react

### Backend (3 packages)
- express
- cors
- body-parser

---

## 🎨 Component Hierarchy

```
App
├── Header (navigation)
├── Routes
│   ├── Home
│   ├── LostFound
│   │   ├── Card (multiple)
│   │   ├── Button
│   │   └── Input (multiple)
│   ├── Canteen
│   │   └── Card (multiple)
│   ├── Events
│   │   └── Card (multiple)
│   ├── Resources
│   │   └── Card (multiple)
│   ├── Schedule
│   │   └── Card
│   └── Profile
│       └── Card
```

---

## 🚀 Build Output Locations

### Frontend Build
- **Command**: `npm run build`
- **Output**: `frontend/dist/`
- **Files**: Optimized HTML, CSS, JS

### Backend
- **No build needed** - runs directly with Node.js
- **Entry**: `backend/index.js`

---

## 📝 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.js` | Vite build settings |
| `tailwind.config.cjs` | Tailwind theme & content paths |
| `postcss.config.cjs` | PostCSS plugins (Tailwind, Autoprefixer) |
| `.gitignore` | Files to exclude from Git |
| `.env.example` | Environment variable templates |

---

## 🔄 Data Flow

```
User Action (Browser)
    ↓
Frontend Page Component
    ↓
API Service (services/api.js)
    ↓
Axios HTTP Request
    ↓
Backend Express Server (index.js)
    ↓
Mock Database (in-memory object)
    ↓
JSON Response
    ↓
Frontend State Update
    ↓
UI Re-render
```

---

## 🎯 Where to Start Coding

### To Customize UI
1. Open `frontend/src/pages/Home.jsx`
2. Replace placeholder content
3. Import your design components

### To Add a New Page
1. Create `frontend/src/pages/YourPage.jsx`
2. Add route in `frontend/src/App.jsx`
3. Add link in header navigation

### To Add a New API Endpoint
1. Open `backend/index.js`
2. Add route handler (e.g., `app.get('/api/newfeature')`)
3. Add method in `frontend/src/services/api.js`

### To Add a New Component
1. Create `frontend/src/components/YourComponent.jsx`
2. Import and use in any page

---

## 📚 Import Paths

### Typical imports in a page:
```javascript
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiMethod } from '../services/api'
import Card from '../components/Card'
import Button from '../components/Button'
import { CONSTANTS } from '../utils/constants'
import { helperFunction } from '../utils/helpers'
```

---

## 🎓 Learning Path

### Beginner
1. Run the app (QUICK_START.md)
2. Explore each page in browser
3. Read the code in `pages/` folder
4. Modify text and see changes

### Intermediate
1. Customize a component
2. Add a new field to Lost & Found form
3. Modify Tailwind colors
4. Add a new mock data item

### Advanced
1. Add a new feature page
2. Create a new API endpoint
3. Implement search functionality
4. Add authentication

---

## 🔍 Finding Things Quickly

### Find a feature implementation
→ Look in `frontend/src/pages/`

### Find a reusable component
→ Look in `frontend/src/components/`

### Find API endpoint
→ Open `backend/index.js`

### Find mock data
→ Open `backend/index.js` → `db` object

### Find API methods
→ Open `frontend/src/services/api.js`

### Find constants/helpers
→ Open `frontend/src/utils/`

---

## 💡 Pro Tips

1. **VS Code Extensions**:
   - ES7+ React snippets
   - Tailwind CSS IntelliSense
   - Prettier
   - ESLint

2. **Hot Reload**:
   - Frontend auto-reloads on save
   - Backend needs manual restart (Ctrl+C, then `npm start`)

3. **Debugging**:
   - Use browser DevTools (F12)
   - Check Console for errors
   - Check Network tab for API calls

4. **Git**:
   - `.gitignore` already configured
   - `node_modules/` excluded
   - Environment files excluded

---

**This structure is designed to be:**
- ✅ Easy to navigate
- ✅ Scalable for growth
- ✅ Industry-standard practices
- ✅ Beginner-friendly

Explore the folders and happy coding! 🚀
