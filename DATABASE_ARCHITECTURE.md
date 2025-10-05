# MySQL Database Architecture

## Database Schema Visualization

```
┌─────────────────────────────────────────────────────────────┐
│                    SYNTRIX DATABASE                          │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐
│     USERS        │  (Authentication & Profiles)
├──────────────────┤
│ • id (PK)        │
│ • name           │
│ • email (UNIQUE) │◄──────┐
│ • password       │       │
│ • roll           │       │  Foreign Key
│ • section        │       │  Relationships
│ • photo          │       │
│ • created_at     │       │
│ • updated_at     │       │
└──────────────────┘       │
         │                 │
         │ Creates         │
         │                 │
         ▼                 │
┌──────────────────┐       │
│   LOSTFOUND      │       │
├──────────────────┤       │
│ • id (PK)        │       │
│ • user_id (FK)   │───────┘
│ • title          │
│ • description    │
│ • category       │
│ • location       │
│ • contact        │
│ • image (base64) │
│ • status         │
│ • created_at     │
│ • updated_at     │
└──────────────────┘

┌──────────────────┐       
│    EVENTS        │       
├──────────────────┤       
│ • id (PK)        │       
│ • user_id (FK)   │───────┐
│ • title          │       │
│ • description    │       │
│ • event_date     │       │
│ • event_time     │       │
│ • location       │       │
│ • organizer      │       │
│ • image          │       │
│ • created_at     │       │
│ • updated_at     │       │
└──────────────────┘       │
                           │
┌──────────────────┐       │
│   RESOURCES      │       │
├──────────────────┤       │
│ • id (PK)        │       │
│ • user_id (FK)   │───────┤
│ • title          │       │
│ • description    │       │
│ • department     │       │
│ • semester       │       │
│ • subject        │       │
│ • url            │       │
│ • file_type      │       │
│ • created_at     │       │
│ • updated_at     │       │
└──────────────────┘       │
                           │
┌──────────────────┐       │
│     POSTS        │       │
├──────────────────┤       │
│ • id (PK)        │       │
│ • user_id (FK)   │───────┘
│ • content        │
│ • image          │
│ • likes          │
│ • created_at     │
│ • updated_at     │
└──────────────────┘

┌──────────────────┐
│    CANTEEN       │  (Independent - No FK)
├──────────────────┤
│ • id (PK)        │
│ • name           │
│ • description    │
│ • price          │
│ • category       │
│ • available      │
│ • rating         │
│ • rating_count   │
│ • image          │
│ • created_at     │
│ • updated_at     │
└──────────────────┘

┌──────────────────┐
│   SCHEDULES      │  (Independent - No FK)
├──────────────────┤
│ • id (PK)        │
│ • section        │
│ • day_of_week    │
│ • time_slot      │
│ • subject        │
│ • teacher        │
│ • room           │
│ • created_at     │
│ • updated_at     │
└──────────────────┘
```

## Data Flow

```
┌─────────────┐
│   FRONTEND  │
│  (React)    │
└──────┬──────┘
       │ HTTP Requests
       │ (axios)
       ▼
┌─────────────┐
│   BACKEND   │
│  (Express)  │
├─────────────┤
│ • Routes    │
│ • Auth      │
│ • Validate  │
└──────┬──────┘
       │ SQL Queries
       │ (mysql2)
       ▼
┌─────────────┐
│    MYSQL    │
│  DATABASE   │
├─────────────┤
│ • Users     │
│ • Lostfound │
│ • Canteen   │
│ • Events    │
│ • Resources │
│ • Schedules │
│ • Posts     │
└─────────────┘
```

## API Endpoints → Database Mapping

| Endpoint | Method | Database Query |
|----------|--------|----------------|
| `/api/auth/signup` | POST | `INSERT INTO users` |
| `/api/auth/login` | POST | `SELECT FROM users WHERE email = ?` |
| `/api/auth/me` | GET | `SELECT FROM users WHERE id = ?` |
| `/api/lostfound` | GET | `SELECT FROM lostfound JOIN users` |
| `/api/lostfound` | POST | `INSERT INTO lostfound` |
| `/api/lostfound/:id` | DELETE | `DELETE FROM lostfound WHERE id = ?` |
| `/api/canteen` | GET | `SELECT FROM canteen` |
| `/api/canteen/rate` | POST | `UPDATE canteen SET rating = ?` |
| `/api/events` | GET | `SELECT FROM events JOIN users` |
| `/api/events` | POST | `INSERT INTO events` |
| `/api/resources` | GET | `SELECT FROM resources JOIN users` |
| `/api/resources` | POST | `INSERT INTO resources` |
| `/api/schedules` | GET | `SELECT FROM schedules WHERE section = ?` |
| `/api/schedules/:section` | POST | `INSERT INTO schedules` |
| `/api/user/:id` | GET | `SELECT FROM users + posts` |

## Authentication Flow

```
┌────────────────────────────────────────────────────┐
│  1. User Signs Up                                   │
│  POST /api/auth/signup                             │
│  { name, email, password, roll, section }          │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  2. Backend Hashes Password (bcrypt)               │
│  Hash with 10 salt rounds                          │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  3. Save to Database                               │
│  INSERT INTO users (name, email, password_hash...) │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  4. Generate JWT Token                             │
│  Sign with secret key, 7-day expiration            │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  5. Return Token + User Data                       │
│  Frontend stores in localStorage                   │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│  6. User Makes Authenticated Request               │
│  Header: Authorization: Bearer <token>             │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  7. Backend Verifies Token                         │
│  jwt.verify(token, JWT_SECRET)                     │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  8. Query Database with User ID                    │
│  SELECT FROM users WHERE id = decoded.id           │
└────────────────────────────────────────────────────┘
```

## Lost & Found Flow with Database

```
┌────────────────────────────────────────────────────┐
│  1. User Opens Lost & Found Page                   │
│  GET /api/lostfound                                │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  2. Backend Queries Database                       │
│  SELECT l.*, u.name FROM lostfound l               │
│  LEFT JOIN users u ON l.user_id = u.id             │
│  ORDER BY l.created_at DESC                        │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  3. Returns Items with User Info                   │
│  [{ id, title, image, user_name, ... }]            │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│  4. User Submits New Item                          │
│  POST /api/lostfound (requires JWT token)          │
│  { title, description, category, location, image } │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  5. Backend Validates Token                        │
│  Extract user_id from JWT                          │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  6. Insert into Database                           │
│  INSERT INTO lostfound                             │
│  (user_id, title, description, ...)                │
│  VALUES (user_id, ?, ?, ...)                       │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  7. Return New Item with ID                        │
│  { id: 123, title: "Lost Wallet", ... }            │
└────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────┐
│  8. User Deletes Item                              │
│  DELETE /api/lostfound/123 (requires JWT)          │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  9. Backend Checks Ownership                       │
│  SELECT FROM lostfound WHERE id = 123              │
│  if (item.user_id !== req.user.id) return 403     │
└──────────────────┬─────────────────────────────────┘
                   ▼
┌────────────────────────────────────────────────────┐
│  10. Delete from Database                          │
│  DELETE FROM lostfound WHERE id = 123              │
└────────────────────────────────────────────────────┘
```

## Connection Pool Architecture

```
┌──────────────────────────────────────────────────┐
│             Backend Server (Node.js)              │
├──────────────────────────────────────────────────┤
│                                                   │
│  ┌────────────────────────────────────────────┐ │
│  │       MySQL Connection Pool                │ │
│  │  (mysql2/promise)                          │ │
│  ├────────────────────────────────────────────┤ │
│  │  Max Connections: 10                       │ │
│  │  Wait for Available: Yes                   │ │
│  │  Keep Alive: Yes                           │ │
│  └─────┬──────────┬──────────┬──────────┬─────┘ │
│        │          │          │          │        │
└────────┼──────────┼──────────┼──────────┼────────┘
         │          │          │          │
         ▼          ▼          ▼          ▼
    ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
    │ Conn 1 │ │ Conn 2 │ │ Conn 3 │ │ Conn N │
    └────┬───┘ └────┬───┘ └────┬───┘ └────┬───┘
         │          │          │          │
         └──────────┴──────────┴──────────┘
                     │
                     ▼
         ┌────────────────────────┐
         │    MySQL Server        │
         │  (localhost:3306)      │
         ├────────────────────────┤
         │  Database: syntrix     │
         └────────────────────────┘
```

## Sample Data Overview

### Canteen (15 items)
- Veg Biryani (₹80) ⭐4.5
- Chicken Biryani (₹120) ⭐4.7
- Masala Dosa (₹60) ⭐4.3
- Idli Sambar (₹40) ⭐4.2
- Paneer Butter Masala (₹100) ⭐4.6
- Tea (₹15) ⭐4.8
- Coffee (₹20) ⭐4.5
- Samosa (₹20) ⭐4.3
- And 7 more items...

### Schedules (Section A - 5 days)
- **Monday**: Data Structures → Database → Networks → Lunch → Web Dev → OS
- **Tuesday**: Algorithms → Software Eng → Networks Lab → Lunch → DB Lab → Math
- **Wednesday**: OS → Data Structures → Web Lab → Lunch → Database → Networks
- **Thursday**: Software Eng → Algorithms → Math → Lunch → OS Lab → Web Dev
- **Friday**: Database → Networks → DS Lab → Lunch → Algorithms → Software Eng

### Users
- 1 default admin account (admin@syntrix.com)
- All user-created accounts persist

## Benefits of MySQL Integration

### ✅ Before (In-Memory)
- Data lost on server restart
- Had to recreate accounts every time
- No relationships between data
- Limited to server RAM

### ✅ After (MySQL)
- ✨ Data persists forever
- ✨ Login works across restarts
- ✨ Foreign key relationships
- ✨ Can handle millions of records
- ✨ Production-ready
- ✨ Backup and restore possible
- ✨ Advanced queries and joins
- ✨ Data integrity enforced

## Production Deployment

Can easily upgrade to cloud MySQL:
- **AWS RDS** (Managed MySQL)
- **Azure Database for MySQL**
- **Google Cloud SQL**
- **DigitalOcean Managed Databases**
- **PlanetScale** (Serverless MySQL)

Just update `.env`:
```env
DB_HOST=your-cloud-db-host.com
DB_USER=production_user
DB_PASSWORD=secure_password
DB_NAME=syntrix
```

No code changes needed! 🚀
