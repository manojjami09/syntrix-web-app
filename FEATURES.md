# Syntrix Features Documentation

Detailed documentation for all features in the Syntrix Smart Campus Companion.

---

## 🔍 Feature 1: Lost & Found Section

### Overview
A platform for students to post and find lost or found items on campus.

### User Stories
- **As a student**, I want to report a lost item so others can contact me if they find it
- **As a student**, I want to post about items I found so the owner can claim them
- **As a student**, I want to filter items by category to find what I'm looking for quickly

### Features
- ✅ View all lost/found posts
- ✅ Post new lost/found items
- ✅ Add images (future: file upload)
- ✅ Specify location where item was lost/found
- ✅ Add contact information
- ✅ Filter by category (ID cards, books, gadgets, wallets, keys, bags, bottles)

### API Endpoints
```
GET  /api/lostfound          - Get all items
POST /api/lostfound          - Create new item
```

### Data Structure
```javascript
{
  id: number,
  title: string,           // "Black Wallet", "Found iPhone"
  category: string,        // "Wallets", "Electronics"
  location: string,        // "Library", "Canteen"
  contact: string,         // Email or phone
  image: string,           // URL (future)
  status: string,          // "lost" or "found"
  datePosted: string,      // ISO date
  postedBy: number         // User ID
}
```

### Future Enhancements
- Image upload
- Mark as "claimed/resolved"
- Search functionality
- Email notifications
- Location map integration

---

## 🍽️ Feature 2: Canteen Food Tracker

### Overview
Real-time or daily updates on canteen menu, availability, and food ratings.

### User Stories
- **As a student**, I want to see today's menu before going to the canteen
- **As a student**, I want to know if my favorite food is available
- **As a student**, I want to rate food items to help others decide

### Features
- ✅ Display daily menu
- ✅ Show availability status (Available/Unavailable)
- ✅ Rate food items (1-5 stars)
- ✅ View average ratings
- 🔲 Add photos of food (future)
- 🔲 Live updates when items run out

### API Endpoints
```
GET  /api/canteen            - Get menu
POST /api/canteen/rate       - Rate an item
```

### Data Structure
```javascript
{
  id: number,
  name: string,              // "Veg Thali", "Sandwich"
  category: string,          // "Lunch", "Snacks", "Beverages"
  available: boolean,
  price: number,             // Future
  rating: number,            // Average rating (1-5)
  ratingCount: number,       // Number of ratings
  image: string,             // URL (future)
  description: string        // Future
}
```

### Future Enhancements
- Live availability updates (WebSockets)
- Pre-order system
- Daily special announcements
- Nutritional information
- Price display
- Canteen admin panel for updates

---

## 📅 Feature 3: Upcoming Events

### Overview
Dynamic display of college events, fests, workshops, and competitions.

### User Stories
- **As a student**, I want to see all upcoming events in one place
- **As a student**, I want to know event details (date, time, location)
- **As an admin**, I want to add/edit/remove events easily

### Features
- ✅ Display all upcoming events
- ✅ Show event title, date, description
- ✅ Admin can add new events (basic POST endpoint)
- 🔲 RSVP/Register for events
- 🔲 Add to calendar
- 🔲 Event reminders

### API Endpoints
```
GET    /api/events           - Get all events
POST   /api/events           - Create event (admin)
PUT    /api/events/:id       - Update event (admin, future)
DELETE /api/events/:id       - Delete event (admin, future)
```

### Data Structure
```javascript
{
  id: number,
  title: string,             // "Tech Talk: AI", "Cultural Fest"
  description: string,
  date: string,              // ISO date
  time: string,              // "10:00 AM"
  location: string,          // "Auditorium", "Ground"
  type: string,              // "Workshop", "Fest", "Competition"
  organizer: string,         // Club or department name
  image: string,             // Poster URL (future)
  registrationLink: string   // Future
}
```

### Future Enhancements
- Event calendar view
- Filter by type (technical, cultural, sports)
- RSVP functionality
- Push notifications for new events
- Event image posters
- Registration integration

---

## 📚 Feature 4: Resource Sharing Hub

### Overview
Platform for students to upload and share study materials, notes, PDFs, and resources.

### User Stories
- **As a student**, I want to share my notes with classmates
- **As a student**, I want to download study materials for my courses
- **As a student**, I want to find resources by department and semester

### Features
- ✅ View all shared resources
- ✅ Filter by department (CSE, ECE, EEE, MECH, CIVIL)
- ✅ Filter by semester (1-8)
- ✅ Upload new resources (basic POST endpoint)
- 🔲 File upload system
- 🔲 Preview PDFs
- 🔲 Like/bookmark resources

### API Endpoints
```
GET  /api/resources          - Get all resources
POST /api/resources          - Upload resource
```

### Data Structure
```javascript
{
  id: number,
  title: string,             // "DBMS Notes Chapter 1-5"
  department: string,        // "CSE", "ECE"
  semester: number,          // 1-8
  subject: string,           // "Database Management Systems"
  url: string,               // Download link
  fileType: string,          // "pdf", "docx", "pptx"
  uploadedBy: number,        // User ID
  uploadDate: string,        // ISO date
  downloads: number,         // Download count
  description: string
}
```

### Future Enhancements
- Actual file upload (multer/cloudinary)
- Preview documents inline
- Search by subject/topic
- Vote/rating system
- Folder organization
- Version control for notes

---

## 🗓️ Feature 5: Daily Schedule

### Overview
Display daily class schedules for all 14 sections, with easy faculty/admin updates.

### User Stories
- **As a student**, I want to view my section's schedule
- **As a student**, I want to see which classes I have today
- **As faculty**, I want to update schedules when classes change
- **As admin**, I want to manage schedules for all sections

### Features
- ✅ View schedules for 14 sections (A1-A4, B1-B4, C1-C4, D1-D2)
- ✅ Section selector dropdown
- ✅ Day-wise schedule display
- ✅ Update schedule (admin, basic POST endpoint)
- 🔲 Export schedule to PDF/image
- 🔲 Notifications for schedule changes

### API Endpoints
```
GET  /api/schedules              - Get all schedules
POST /api/schedules/:section     - Update section schedule
```

### Data Structure
```javascript
{
  section: string,               // "A1", "B2", etc.
  schedule: {
    monday: [
      { time: "9:00 AM", subject: "Math", room: "101", faculty: "Dr. Smith" }
    ],
    tuesday: [...],
    wednesday: [...],
    thursday: [...],
    friday: [...]
  }
}
```

### Future Enhancements
- Room number and faculty name
- Calendar integration
- Free period highlighting
- Schedule change notifications
- Print/export functionality
- Timetable comparison between sections

---

## 👤 Feature 6: User Profile

### Overview
Personal profile for each student showing their information, posts, and activity.

### User Stories
- **As a student**, I want to view my profile
- **As a student**, I want to edit my details
- **As a student**, I want to see my activity (items posted, resources shared)
- **As a student**, I want to track my notifications

### Features
- ✅ View profile (name, roll, section, photo)
- ✅ Display user's posts (lost/found items, resources)
- 🔲 Edit profile
- 🔲 Upload profile photo
- 🔲 View notifications
- 🔲 Activity history

### API Endpoints
```
GET    /api/user/:id           - Get user profile
PUT    /api/user/:id           - Update profile (future)
GET    /api/user/:id/posts     - Get user's posts (future)
```

### Data Structure
```javascript
{
  id: number,
  name: string,                // "John Doe"
  email: string,               // "john@college.edu"
  roll: string,                // "23CS1001"
  section: string,             // "A1"
  department: string,          // "CSE"
  semester: number,            // 5
  photo: string,               // Profile photo URL
  posts: [                     // User's activity
    { id: 1, type: "lostfound", title: "Lost Calculator" }
  ],
  joinDate: string,            // ISO date
  bio: string                  // Future
}
```

### Future Enhancements
- Profile editing
- Photo upload
- Email verification
- Password change
- Notification preferences
- Activity feed
- Privacy settings

---

## 🔐 Future Feature: Authentication

### Overview
Secure login system using email/password or Google Sign-In.

### Planned Features
- Email/password registration
- Google OAuth integration
- Email verification
- Password reset
- Session management
- Role-based access (Student, Faculty, Admin)

### API Endpoints (Planned)
```
POST /api/auth/signup          - Register new user
POST /api/auth/login           - Login
POST /api/auth/logout          - Logout
POST /api/auth/forgot-password - Password reset
GET  /api/auth/verify-email    - Verify email
```

---

## 🎨 UI Integration Notes

### Design System
- **Colors**: Define primary, secondary colors in Tailwind config
- **Typography**: Use consistent font sizes and weights
- **Spacing**: Follow 4px/8px grid system
- **Components**: Use provided Card, Button, Input components as base

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid layouts for cards and items
- Collapsible navigation for mobile

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Screen reader support

---

## 📊 Analytics & Tracking (Future)

### Potential Metrics
- Most viewed resources by department
- Popular canteen items
- Event attendance tracking
- Lost & found success rate
- Active users per section
- Peak usage times

---

## 🔒 Security Considerations

### Current (Mock Data)
- No authentication (open API)
- In-memory data (resets on restart)
- CORS enabled for localhost

### Production Requirements
- JWT authentication
- Input validation and sanitization
- Rate limiting
- HTTPS only
- Database security (encrypted passwords)
- File upload validation
- CSRF protection

---

## 🚀 Deployment Checklist

### Frontend
- [ ] Build optimized production bundle
- [ ] Set correct API base URL
- [ ] Configure environment variables
- [ ] Enable HTTPS
- [ ] Add analytics (optional)

### Backend
- [ ] Connect to production database
- [ ] Set up file storage (S3/Cloudinary)
- [ ] Configure environment variables
- [ ] Enable authentication
- [ ] Set up logging
- [ ] Configure CORS for production domain
- [ ] Add rate limiting

---

## 📈 Roadmap

### Phase 1: MVP (Current)
- ✅ Basic UI structure
- ✅ Mock API endpoints
- ✅ Core feature pages
- ✅ Routing setup

### Phase 2: Backend Integration
- Database setup (MongoDB/Firebase)
- Real API implementation
- Authentication system
- File upload system

### Phase 3: Enhanced Features
- Notifications
- Real-time updates
- Search functionality
- Advanced filtering

### Phase 4: Polish
- Performance optimization
- UI/UX refinements
- Mobile app (React Native)
- Admin dashboard

---

## 🤝 Contributing Guidelines

### Adding New Features
1. Update this FEATURES.md document
2. Create API endpoint in backend
3. Create/update frontend page/component
4. Add to navigation if needed
5. Update README.md
6. Test thoroughly

### Code Style
- Use meaningful variable names
- Comment complex logic
- Follow React best practices
- Keep components small and focused
- Use Tailwind utility classes

---

**Last Updated**: October 5, 2025
