# Syntrix - Smart Campus Companion

A full-stack website for college students to enhance campus life with features like Lost & Found, Canteen Menu, Events, Resource Sharing, Daily Schedules, and User Profiles.

**✨ NOW WITH MYSQL DATABASE - Data persists across server restarts!**

---

## 📖 **[→ Documentation Index (START HERE)](INDEX.md)** ← Complete guide to all docs

## 🔥 NEW: MySQL Integration

**Your data now persists!** The app uses MySQL instead of in-memory storage.

- **🎯 [QUICK_SETUP.md](QUICK_SETUP.md)** - 3-step MySQL setup (2 minutes)
- **📚 [DATABASE_SETUP.md](DATABASE_SETUP.md)** - Detailed MySQL guide with troubleshooting
- **📋 [MYSQL_INTEGRATION.md](MYSQL_INTEGRATION.md)** - What changed and why

## 📖 Quick Links

- **🚀 [QUICK_START.md](QUICK_START.md)** - Get running in 5 minutes
- **📋 [SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup with troubleshooting  
- **📊 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - What's been created
- **✨ [FEATURES.md](FEATURES.md)** - Complete feature documentation
- **📁 [FILE_STRUCTURE.md](FILE_STRUCTURE.md)** - Visual project structure
- **📝 [TODO.md](TODO.md)** - Development roadmapt Campus Companion

A full-stack website for college students to enhance campus life with features like Lost & Found, Canteen Menu, Events, Resource Sharing, Daily Schedules, and User Profiles.

---

## � **[→ Documentation Index (START HERE)](INDEX.md)** ← Complete guide to all docs

## 📖 Quick Links

- **🚀 [QUICK_START.md](QUICK_START.md)** - Get running in 5 minutes
- **📋 [SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup with troubleshooting  
- **📊 [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - What's been created
- **✨ [FEATURES.md](FEATURES.md)** - Complete feature documentation
- **📁 [FILE_STRUCTURE.md](FILE_STRUCTURE.md)** - Visual project structure
- **📝 [TODO.md](TODO.md)** - Development roadmap

---

## 📁 Project Structure

```
syntrix2/
├── frontend/          # Vite + React + Tailwind frontend
│   ├── src/
│   │   ├── pages/     # Feature pages (Home, LostFound, Canteen, etc.)
│   │   ├── components/# Reusable UI components (Button, Card, Input)
│   │   ├── services/  # API client and service functions
│   │   ├── context/   # AuthContext for authentication
│   │   ├── App.jsx    # Main app with routing
│   │   └── main.jsx   # Entry point
│   └── package.json
│
└── backend/           # Express + MySQL API server
    ├── config/
    │   └── database.js    # MySQL connection config
    ├── database/
    │   └── schema.sql     # Database schema and sample data
    ├── index.js           # Server with MySQL endpoints
    ├── .env.example       # Environment variables template
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- **MySQL Server** installed and running
- Three terminal windows (backend setup, backend server, frontend)

### Step 1: MySQL Database Setup (First Time Only)

Choose one method:

**Option A: Quick Setup (Recommended)**
```powershell
# See QUICK_SETUP.md for 3 simple steps (2 minutes)
```

**Option B: Automated Script**
```powershell
.\setup-database.ps1
```

**Option C: Manual Setup**
```powershell
# 1. Create database
mysql -u root -p -e "CREATE DATABASE syntrix;"

# 2. Import schema
mysql -u root -p syntrix < backend/database/schema.sql

# 3. Create .env file in backend folder with your MySQL credentials
```

### Step 2: Backend Setup

```powershell
cd backend
npm install
node index.js
```

Backend runs on **http://localhost:4000**
You should see: ✅ MySQL Database Connected Successfully

### Step 3: Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:5174** (or next available port)

### Step 4: Test the App

1. Open http://localhost:5174
2. Default login credentials:
   - Email: `admin@syntrix.com`
   - Password: `admin123`
3. Or create a new account - it will persist across server restarts! 🎉

## 🎯 Features Overview

### 1. **Lost & Found** (`/lost-found`)
- View all lost/found items
- Post new items with category, location, and contact
- Filter by category (ID cards, books, gadgets)

### 2. **Canteen Food Tracker** (`/canteen`)
- View daily menu with availability status
- Rate food items
- See average ratings

### 3. **Upcoming Events** (`/events`)
- Browse college events, fests, and workshops
- Admin can add/edit/remove events
- Shows event date and description

### 4. **Resource Sharing Hub** (`/resources`)
- Upload and share notes, PDFs, study materials
- Categorized by department and semester
- Download shared resources

### 5. **Daily Schedule** (`/schedule`)
- View class schedules for 14 sections (A1, A2, etc.)
- Faculty/admin can update schedules
- Section-wise filtering

### 6. **User Profile** (`/profile`)
- View profile with name, roll number, section, photo
- Track your posts (lost items, resources shared)
- Edit profile details

## 🧪 Testing the Application

### Sample API Endpoints

The backend provides these mock endpoints:

- `GET /api/lostfound` - Get all lost/found items
- `POST /api/lostfound` - Create new item
- `GET /api/canteen` - Get canteen menu
- `POST /api/canteen/rate` - Rate a food item
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event
- `GET /api/resources` - Get all resources
- `POST /api/resources` - Upload new resource
- `GET /api/schedules` - Get all section schedules
- `POST /api/schedules/:section` - Update section schedule
- `GET /api/user/:id` - Get user profile by ID

### Sample Data

The backend comes with mock data:
- 2 lost/found items
- 2 canteen menu items
- 2 upcoming events
- 1 study resource
- Schedules for sections A1 and A2
- 1 sample user profile

### Testing Flow

1. **Start both servers** (backend on 4000, frontend on 5173)
2. **Open browser** to http://localhost:5173
3. **Navigate through pages** using the header menu
4. **View mock data** on each page (loaded from backend)
5. **Check browser console** for API calls and responses

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite (build tool)
- React Router (routing)
- Tailwind CSS (styling)
- Axios (HTTP client)

**Backend:**
- Node.js
- Express (REST API)
- CORS (cross-origin requests)
- In-memory mock data store

## 📝 Next Steps

1. **Integrate your UI design** - Replace placeholder components with your design
2. **Add authentication** - Implement login/signup with email or Google Sign-In
3. **Connect to real database** - Replace mock data with MongoDB or Firebase
4. **Add file upload** - Implement actual file upload for resources and images
5. **Implement admin panel** - Add admin routes for managing events and schedules
6. **Add real-time updates** - Use WebSockets for live canteen menu updates
7. **Deploy** - Host frontend (Vercel/Netlify) and backend (Render/Railway)

## 🎨 Customization

- **Colors/Theme**: Edit `frontend/tailwind.config.cjs`
- **API URL**: Update `frontend/src/services/api.js` baseURL
- **Mock Data**: Modify `backend/index.js` db object
- **Components**: Add/edit files in `frontend/src/components/`
- **Pages**: Customize `frontend/src/pages/` components

## 📦 Project Structure Details

### Frontend Structure
```
src/
├── pages/          # Main feature pages
├── components/     # Reusable UI components
├── services/       # API integration layer
├── App.jsx         # Root component with routes
├── main.jsx        # React entry point
└── styles.css      # Global Tailwind imports
```

### Backend Structure
```
backend/
└── index.js        # Express server + mock data + routes
```

## 🤝 Contributing

This is a scaffolded starter project. Feel free to:
- Add new features
- Improve UI/UX
- Refactor code structure
- Add tests
- Enhance documentation

## 📄 License

This is a college project starter template.
