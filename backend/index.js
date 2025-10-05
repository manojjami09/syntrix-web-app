const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const { query, queryOne, testConnection } = require('./config/database')

const app = express()
app.use(cors())
app.use(bodyParser.json({ limit: '50mb' })) // Increased limit for base64 images
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }))

// Secret key for JWT (in production, use environment variable)
const JWT_SECRET = 'syntrix-secret-key-2025'

// Database connection status
let dbConnected = false

// In-memory fallback data (used when MySQL is not available)
const db = {
  accounts: [],
  lostfound: [
    { 
      id: 1, 
      title: 'Black Wallet', 
      description: 'Lost near the library entrance',
      category: 'Wallets', 
      location: 'Library', 
      contact: 'alice@college.edu',
      image: null
    },
    { 
      id: 2, 
      title: 'Found Keys', 
      description: 'Set of keys with blue keychain',
      category: 'Keys', 
      location: 'Canteen', 
      contact: 'bob@college.edu',
      image: null
    },
  ],
  canteen: [
    { id: 1, name: 'Veg Thali', description: 'Complete meal with rice, dal, vegetables', price: 80, category: 'Main Course', available: true, rating: 4.2, rating_count: 50 },
    { id: 2, name: 'Masala Dosa', description: 'Crispy dosa with potato filling', price: 60, category: 'Breakfast', available: true, rating: 4.5, rating_count: 80 },
    { id: 3, name: 'Tea', description: 'Hot masala tea', price: 15, category: 'Beverages', available: true, rating: 4.8, rating_count: 200 },
    { id: 4, name: 'Coffee', description: 'Fresh brewed coffee', price: 20, category: 'Beverages', available: true, rating: 4.6, rating_count: 150 },
    { id: 5, name: 'Samosa', description: 'Crispy fried samosa with chutney', price: 20, category: 'Snacks', available: true, rating: 4.3, rating_count: 120 },
  ],
  events: [
    { id: 1, user_id: 1, organizer_name: 'Admin', title: 'Tech Talk: AI', date: '2025-10-20', description: 'Guest lecture on AI trends.', image: null },
    { id: 2, user_id: 1, organizer_name: 'Admin', title: 'Cultural Fest', date: '2025-11-05', description: 'Two-day cultural fest.', image: null },
  ],
  resources: [
    { id: 1, title: 'DBMS Notes', department: 'CSE', semester: 5, url: 'https://example.com/dbms.pdf' },
  ],
  schedules: [
    { id: 1, section: 'Class 1', time_slot: '09:00', activity: 'Mathematics - Room 101' },
    { id: 2, section: 'Class 1', time_slot: '10:00', activity: 'Physics - Room 102' },
    { id: 3, section: 'Class 2', time_slot: '09:00', activity: 'Chemistry - Room 201' }
  ],
  users: [
    { id: 1, name: 'John Doe', roll: '23CS1001', section: 'A1', photo: 'https://placehold.it/100', posts: [{id: 1, title: 'Lost: Calculator'}] },
  ],
  accounts: [] // Store registered users with hashed passwords
}

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.split(' ')[1]
  
  if (!token) return res.status(401).json({ error: 'Access token required' })
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' })
    req.user = user
    next()
  })
}

// Auth routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password, roll, section } = req.body
    
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' })
    }
    
    let userId
    
    if (dbConnected) {
      // MySQL mode
      // Check if user already exists
      const existingUser = await queryOne(
        'SELECT id FROM users WHERE email = ?',
        [email]
      )
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email' })
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10)
      
      // Insert user into database
      const result = await query(
        'INSERT INTO users (name, email, password, roll, section) VALUES (?, ?, ?, ?, ?)',
        [name, email, hashedPassword, roll || '', section || '']
      )
      
      userId = result.insertId
    } else {
      // In-memory fallback
      // Check if user already exists
      const existingUser = db.accounts.find(u => u.email === email)
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email' })
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10)
      
      // Create new user
      userId = db.accounts.length + 1
      const newUser = {
        id: userId,
        name,
        email,
        password: hashedPassword,
        roll: roll || '',
        section: section || '',
        created_at: new Date().toISOString()
      }
      db.accounts.push(newUser)
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { id: userId, email, name },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    // Return user data (without password) and token
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: userId,
        name,
        email,
        roll: roll || '',
        section: section || ''
      },
      token
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }
    
    let user
    
    if (dbConnected) {
      // MySQL mode
      // Find user in database
      user = await queryOne(
        'SELECT * FROM users WHERE email = ?',
        [email]
      )
    } else {
      // In-memory fallback
      user = db.accounts.find(u => u.email === email)
    }
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    
    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    )
    
    // Return user data (without password) and token
    const { password: _, ...userWithoutPassword } = user
    res.json({
      message: 'Login successful',
      user: userWithoutPassword,
      token
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get current user profile (protected route)
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    let user
    
    if (dbConnected) {
      // MySQL mode
      user = await queryOne(
        'SELECT id, name, email, roll, section, photo, created_at FROM users WHERE id = ?',
        [req.user.id]
      )
    } else {
      // In-memory fallback
      user = db.accounts.find(u => u.id === req.user.id)
      if (user) {
        // Remove password from response
        const { password, ...userWithoutPassword } = user
        user = userWithoutPassword
      }
    }
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    console.error('Error fetching user:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Lost and Found endpoints
app.get('/api/lostfound', async (req, res) => {
  try {
    if (dbConnected) {
      const items = await query(
        'SELECT l.*, u.name as user_name, u.email as user_email FROM lostfound l LEFT JOIN users u ON l.user_id = u.id ORDER BY l.created_at DESC'
      )
      res.json(items)
    } else {
      res.json(db.lostfound)
    }
  } catch (error) {
    console.error('Error fetching lost items:', error)
    res.json(db.lostfound)
  }
})

app.post('/api/lostfound', authenticateToken, async (req, res) => {
  try {
    const { title, description, category, location, contact, image } = req.body
    
    if (dbConnected) {
      const result = await query(
        'INSERT INTO lostfound (user_id, title, description, category, location, contact, image, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [req.user.id, title, description, category, location, contact, image, 'lost']
      )
      
      const newItem = await queryOne(
        'SELECT l.*, u.name as user_name FROM lostfound l LEFT JOIN users u ON l.user_id = u.id WHERE l.id = ?',
        [result.insertId]
      )
      res.status(201).json(newItem)
    } else {
      // In-memory fallback
      const newItem = {
        id: db.lostfound.length + 1,
        user_id: req.user.id,
        user_name: req.user.name || 'User',
        title,
        description,
        category,
        location,
        contact,
        image: image || null,
        status: 'lost',
        created_at: new Date().toISOString()
      }
      db.lostfound.push(newItem)
      res.status(201).json(newItem)
    }
  } catch (error) {
    console.error('Error creating lost item:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.delete('/api/lostfound/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    
    if (dbConnected) {
      // Check if item exists and belongs to user
      const item = await queryOne(
        'SELECT * FROM lostfound WHERE id = ?',
        [id]
      )
      
      if (!item) {
        return res.status(404).json({ error: 'Item not found' })
      }
      
      // Allow deletion if user owns the item
      if (item.user_id !== req.user.id) {
        return res.status(403).json({ error: 'You can only delete your own items' })
      }
      
      await query('DELETE FROM lostfound WHERE id = ?', [id])
      res.json({ message: 'Item deleted successfully', item })
    } else {
      // In-memory fallback - Allow any authenticated user to delete in demo mode
      const itemIndex = db.lostfound.findIndex(item => item.id === id)
      
      if (itemIndex === -1) {
        return res.status(404).json({ error: 'Item not found' })
      }
      
      const item = db.lostfound[itemIndex]
      
      // In demo mode, allow deletion by anyone (no ownership check)
      db.lostfound.splice(itemIndex, 1)
      res.json({ message: 'Item deleted successfully', item })
    }
  } catch (error) {
    console.error('Error deleting item:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Canteen endpoints
app.get('/api/canteen', async (req, res) => {
  try {
    if (dbConnected) {
      const items = await query('SELECT * FROM canteen ORDER BY category, name')
      res.json(items)
    } else {
      // Fallback to in-memory data
      res.json(db.canteen)
    }
  } catch (error) {
    console.error('Error fetching canteen items:', error)
    // Fallback to in-memory data on error
    res.json(db.canteen)
  }
})

app.post('/api/canteen', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, category, available, image } = req.body
    
    if (!name || !price) {
      return res.status(400).json({ error: 'Name and price are required' })
    }
    
    if (dbConnected) {
      const result = await query(
        'INSERT INTO canteen (name, description, price, category, available, image) VALUES (?, ?, ?, ?, ?, ?)',
        [name, description || '', parseFloat(price), category || 'General', available !== false, image || null]
      )
      
      const newItem = await queryOne('SELECT * FROM canteen WHERE id = ?', [result.insertId])
      res.status(201).json(newItem)
    } else {
      // Fallback to in-memory data
      const newItem = {
        id: Date.now(),
        name,
        description: description || '',
        price: parseFloat(price),
        category: category || 'General',
        available: available !== false,
        rating: 0,
        rating_count: 0,
        image: image || null
      }
      db.canteen.push(newItem)
      res.status(201).json(newItem)
    }
  } catch (error) {
    console.error('Error creating canteen item:', error)
    // Fallback to in-memory data
    const newItem = {
      id: Date.now(),
      name: req.body.name,
      description: req.body.description || '',
      price: parseFloat(req.body.price),
      category: req.body.category || 'General',
      available: req.body.available !== false,
      rating: 0,
      rating_count: 0,
      image: req.body.image || null
    }
    db.canteen.push(newItem)
    res.status(201).json(newItem)
  }
})

app.delete('/api/canteen/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    
    if (dbConnected) {
      const item = await queryOne('SELECT * FROM canteen WHERE id = ?', [id])
      if (!item) {
        return res.status(404).json({ error: 'Item not found' })
      }
      
      await query('DELETE FROM canteen WHERE id = ?', [id])
      res.json({ message: 'Item deleted successfully', item })
    } else {
      // Fallback to in-memory data
      const index = db.canteen.findIndex(item => item.id === id)
      if (index === -1) {
        return res.status(404).json({ error: 'Item not found' })
      }
      
      const deletedItem = db.canteen.splice(index, 1)[0]
      res.json({ message: 'Item deleted successfully', item: deletedItem })
    }
  } catch (error) {
    console.error('Error deleting item:', error)
    // Fallback to in-memory data
    const index = db.canteen.findIndex(item => item.id === parseInt(req.params.id))
    if (index === -1) {
      return res.status(404).json({ error: 'Item not found' })
    }
    
    const deletedItem = db.canteen.splice(index, 1)[0]
    res.json({ message: 'Item deleted successfully', item: deletedItem })
  }
})

app.post('/api/canteen/rate', async (req, res) => {
  try {
    const { id, rating } = req.body
    const item = await queryOne('SELECT * FROM canteen WHERE id = ?', [id])
    if (!item) return res.status(404).json({ error: 'Item not found' })
    
    // Calculate new average rating
    const newRatingCount = item.rating_count + 1
    const newRating = ((item.rating * item.rating_count) + rating) / newRatingCount
    
    await query(
      'UPDATE canteen SET rating = ?, rating_count = ? WHERE id = ?',
      [newRating, newRatingCount, id]
    )
    
    const updatedItem = await queryOne('SELECT * FROM canteen WHERE id = ?', [id])
    res.json(updatedItem)
  } catch (error) {
    console.error('Error rating item:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Events endpoints
app.get('/api/events', async (req, res) => {
  try {
    if (dbConnected) {
      const events = await query(
        'SELECT e.*, u.name as organizer_name FROM events e LEFT JOIN users u ON e.user_id = u.id ORDER BY e.event_date DESC'
      )
      res.json(events)
    } else {
      res.json(db.events)
    }
  } catch (error) {
    console.error('Error fetching events:', error)
    res.json(db.events)
  }
})

app.post('/api/events', authenticateToken, async (req, res) => {
  try {
    const { title, description, date, image } = req.body
    
    // Validation
    if (!title || !description || !date) {
      return res.status(400).json({ error: 'Title, description, and date are required' })
    }
    
    if (dbConnected) {
      const result = await query(
        'INSERT INTO events (user_id, title, description, event_date, image) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, title, description, date, image || null]
      )
      
      const newEvent = await queryOne(
        'SELECT e.*, u.name as organizer_name FROM events e LEFT JOIN users u ON e.user_id = u.id WHERE e.id = ?',
        [result.insertId]
      )
      res.status(201).json(newEvent)
    } else {
      // In-memory fallback
      const newEvent = {
        id: db.events.length + 1,
        user_id: req.user.id,
        organizer_name: req.user.name || 'User',
        title,
        description,
        date,
        image: image || null,
        created_at: new Date().toISOString()
      }
      db.events.push(newEvent)
      res.status(201).json(newEvent)
    }
  } catch (error) {
    console.error('Error creating event:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.delete('/api/events/:id', authenticateToken, async (req, res) => {
  try {
    const eventId = parseInt(req.params.id)
    
    if (dbConnected) {
      // Check if event exists and user owns it
      const event = await queryOne('SELECT * FROM events WHERE id = ?', [eventId])
      
      if (!event) {
        return res.status(404).json({ error: 'Event not found' })
      }
      
      if (event.user_id !== req.user.id) {
        return res.status(403).json({ error: 'You can only delete your own events' })
      }
      
      await query('DELETE FROM events WHERE id = ?', [eventId])
      res.json({ message: 'Event deleted successfully', event })
    } else {
      // In-memory fallback - Allow any authenticated user to delete in demo mode
      const eventIndex = db.events.findIndex(e => e.id === eventId)
      
      if (eventIndex === -1) {
        return res.status(404).json({ error: 'Event not found' })
      }
      
      const event = db.events[eventIndex]
      
      // In demo mode, allow deletion by anyone (no ownership check)
      db.events.splice(eventIndex, 1)
      res.json({ message: 'Event deleted successfully', event })
    }
  } catch (error) {
    console.error('Error deleting event:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Resources endpoints
// Resources endpoints
app.get('/api/resources', async (req, res) => {
  try {
    if (dbConnected) {
      const resources = await query(
        'SELECT r.*, u.name as uploader_name FROM resources r LEFT JOIN users u ON r.user_id = u.id ORDER BY r.created_at DESC'
      )
      res.json(resources)
    } else {
      // Fallback to in-memory data
      res.json(db.resources)
    }
  } catch (error) {
    console.error('Error fetching resources:', error)
    // Fallback to in-memory data
    res.json(db.resources)
  }
})

app.post('/api/resources', authenticateToken, async (req, res) => {
  try {
    const { title, description, department, semester, subject, url, file_type } = req.body
    
    if (!title || !url) {
      return res.status(400).json({ error: 'Title and URL are required' })
    }
    
    if (dbConnected) {
      const result = await query(
        'INSERT INTO resources (user_id, title, description, department, semester, subject, url, file_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [req.user.id, title, description, department, semester, subject, url, file_type]
      )
      
      const newResource = await queryOne(
        'SELECT r.*, u.name as uploader_name FROM resources r LEFT JOIN users u ON r.user_id = u.id WHERE r.id = ?',
        [result.insertId]
      )
      res.status(201).json(newResource)
    } else {
      // Fallback to in-memory data
      const newResource = {
        id: Date.now(),
        user_id: req.user.id,
        title,
        description: description || '',
        department: department || '',
        semester: semester || '',
        subject: subject || '',
        url,
        file_type: file_type || 'pdf',
        uploader_name: req.user.name
      }
      db.resources.push(newResource)
      res.status(201).json(newResource)
    }
  } catch (error) {
    console.error('Error creating resource:', error)
    // Fallback to in-memory data
    const newResource = {
      id: Date.now(),
      user_id: req.user?.id || 1,
      title: req.body.title,
      description: req.body.description || '',
      department: req.body.department || '',
      semester: req.body.semester || '',
      subject: req.body.subject || '',
      url: req.body.url,
      file_type: req.body.file_type || 'pdf'
    }
    db.resources.push(newResource)
    res.status(201).json(newResource)
  }
})

app.delete('/api/resources/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    
    if (dbConnected) {
      const resource = await queryOne('SELECT * FROM resources WHERE id = ?', [id])
      if (!resource) {
        return res.status(404).json({ error: 'Resource not found' })
      }
      
      // Allow deletion if user owns the resource
      if (resource.user_id !== req.user.id) {
        return res.status(403).json({ error: 'You can only delete your own resources' })
      }
      
      await query('DELETE FROM resources WHERE id = ?', [id])
      res.json({ message: 'Resource deleted successfully', resource })
    } else {
      // Fallback to in-memory data
      const index = db.resources.findIndex(r => r.id === id)
      if (index === -1) {
        return res.status(404).json({ error: 'Resource not found' })
      }
      
      const deletedResource = db.resources.splice(index, 1)[0]
      res.json({ message: 'Resource deleted successfully', resource: deletedResource })
    }
  } catch (error) {
    console.error('Error deleting resource:', error)
    // Fallback to in-memory data
    const index = db.resources.findIndex(r => r.id === parseInt(req.params.id))
    if (index === -1) {
      return res.status(404).json({ error: 'Resource not found' })
    }
    
    const deletedResource = db.resources.splice(index, 1)[0]
    res.json({ message: 'Resource deleted successfully', resource: deletedResource })
  }
})

// Schedules endpoints
app.get('/api/schedules', async (req, res) => {
  try {
    if (dbConnected) {
      const { section } = req.query
      let schedules
      
      if (section) {
        schedules = await query(
          'SELECT * FROM schedules WHERE section = ? ORDER BY FIELD(day_of_week, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"), time_slot',
          [section]
        )
      } else {
        schedules = await query(
          'SELECT * FROM schedules ORDER BY section, FIELD(day_of_week, "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"), time_slot'
        )
      }
      
      res.json(schedules)
    } else {
      // In-memory fallback - return array of all schedules for all sections
      res.json(db.schedules)
    }
  } catch (error) {
    console.error('Error fetching schedules:', error)
    res.json(db.schedules)
  }
})

app.post('/api/schedules', authenticateToken, async (req, res) => {
  try {
    const { section, time, description } = req.body
    
    if (!section || !time || !description) {
      return res.status(400).json({ error: 'Section, time, and description are required' })
    }
    
    if (dbConnected) {
      const result = await query(
        'INSERT INTO schedules (section, time_slot, activity) VALUES (?, ?, ?)',
        [section, time, description]
      )
      
      const newSchedule = await queryOne('SELECT * FROM schedules WHERE id = ?', [result.insertId])
      res.status(201).json(newSchedule)
    } else {
      // In-memory fallback
      const newSchedule = {
        id: db.schedules.length + 1,
        section,
        time_slot: time,
        activity: description,
        created_at: new Date().toISOString()
      }
      db.schedules.push(newSchedule)
      res.status(201).json(newSchedule)
    }
  } catch (error) {
    console.error('Error creating schedule:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.delete('/api/schedules/:id', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id)
    
    if (dbConnected) {
      const schedule = await queryOne('SELECT * FROM schedules WHERE id = ?', [id])
      
      if (!schedule) {
        return res.status(404).json({ error: 'Schedule not found' })
      }
      
      await query('DELETE FROM schedules WHERE id = ?', [id])
      res.json({ message: 'Schedule deleted successfully', schedule })
    } else {
      // In-memory fallback - Allow any authenticated user to delete in demo mode
      const scheduleIndex = db.schedules.findIndex(s => s.id === id)
      
      if (scheduleIndex === -1) {
        return res.status(404).json({ error: 'Schedule not found' })
      }
      
      const schedule = db.schedules[scheduleIndex]
      db.schedules.splice(scheduleIndex, 1)
      res.json({ message: 'Schedule deleted successfully', schedule })
    }
  } catch (error) {
    console.error('Error deleting schedule:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// User profile endpoint
app.get('/api/user/:id', async (req, res) => {
  try {
    const user = await queryOne(
      'SELECT id, name, email, roll, section, photo, created_at FROM users WHERE id = ?',
      [req.params.id]
    )
    if (!user) return res.status(404).json({ error: 'User not found' })
    
    // Get user's posts
    const posts = await query(
      'SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC',
      [req.params.id]
    )
    
    user.posts = posts
    res.json(user)
  } catch (error) {
    console.error('Error fetching user:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

const port = process.env.PORT || 4000

// Initialize database connection and start server
async function startServer() {
  dbConnected = await testConnection()
  
  if (!dbConnected) {
    console.error('\n⚠️  Server starting WITHOUT database connection')
    console.error('⚠️  Using IN-MEMORY storage (data will be lost on restart)')
    console.error('⚠️  To enable MySQL, see QUICK_SETUP.md\n')
  }
  
  app.listen(port, () => {
    console.log(`\n🚀 Syntrix API Server running on http://localhost:${port}`)
    if (dbConnected) {
      console.log(`📊 Database: MySQL Connected ✅`)
      console.log(`💾 Data will persist across restarts`)
    } else {
      console.log(`📊 Database: In-Memory Mode ⚠️`)
      console.log(`💾 Data will be lost on server restart`)
      console.log(`📚 Follow QUICK_SETUP.md to enable MySQL persistence`)
    }
    console.log()
  })
}

startServer()
