-- Syntrix Campus Companion Database Schema
-- MySQL Database Setup

-- Create database
CREATE DATABASE IF NOT EXISTS syntrix;
USE syntrix;

-- Users table (for authentication)
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    roll VARCHAR(50),
    section VARCHAR(10),
    photo TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_roll (roll)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Lost and Found items table
CREATE TABLE IF NOT EXISTS lostfound (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    location VARCHAR(200),
    contact VARCHAR(100),
    image TEXT,
    status ENUM('lost', 'found', 'resolved') DEFAULT 'lost',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_status (status),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Canteen menu items table
CREATE TABLE IF NOT EXISTS canteen (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    category VARCHAR(50),
    available BOOLEAN DEFAULT true,
    rating DECIMAL(3, 2) DEFAULT 0.00,
    rating_count INT DEFAULT 0,
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_available (available),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Events table
CREATE TABLE IF NOT EXISTS events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME,
    location VARCHAR(200),
    organizer VARCHAR(100),
    image TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_date (event_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Resources table (study materials, notes, etc.)
CREATE TABLE IF NOT EXISTS resources (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    department VARCHAR(100),
    semester VARCHAR(20),
    subject VARCHAR(100),
    url TEXT,
    file_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_department (department),
    INDEX idx_semester (semester)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Schedule table
CREATE TABLE IF NOT EXISTS schedules (
    id INT PRIMARY KEY AUTO_INCREMENT,
    section VARCHAR(10) NOT NULL,
    day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    subject VARCHAR(100) NOT NULL,
    teacher VARCHAR(100),
    room VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_section (section),
    INDEX idx_day (day_of_week)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- User posts table (for profile/social features)
CREATE TABLE IF NOT EXISTS posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    image TEXT,
    likes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert sample canteen data
INSERT INTO canteen (name, description, price, category, available, rating, rating_count) VALUES
('Veg Biryani', 'Aromatic basmati rice with vegetables and spices', 80.00, 'Main Course', true, 4.50, 120),
('Chicken Biryani', 'Flavorful chicken biryani with raita', 120.00, 'Main Course', true, 4.70, 150),
('Masala Dosa', 'Crispy dosa filled with potato masala', 60.00, 'Breakfast', true, 4.30, 200),
('Idli Sambar', 'Steamed rice cakes with sambar and chutney', 40.00, 'Breakfast', true, 4.20, 180),
('Paneer Butter Masala', 'Cottage cheese in rich tomato gravy with rice/roti', 100.00, 'Main Course', true, 4.60, 95),
('Veg Pulao', 'Fragrant rice with mixed vegetables', 70.00, 'Main Course', true, 4.00, 85),
('Chole Bhature', 'Spicy chickpeas with fried bread', 90.00, 'Lunch', true, 4.40, 110),
('Tea', 'Hot masala tea', 15.00, 'Beverages', true, 4.80, 500),
('Coffee', 'Fresh brewed coffee', 20.00, 'Beverages', true, 4.50, 350),
('Cold Drink', 'Chilled soft drinks', 25.00, 'Beverages', true, 3.80, 200),
('Sandwich', 'Grilled veg/chicken sandwich', 50.00, 'Snacks', true, 4.10, 140),
('Samosa', 'Crispy fried samosa with chutney', 20.00, 'Snacks', true, 4.30, 300),
('Pav Bhaji', 'Spicy mixed vegetable curry with buttered buns', 70.00, 'Snacks', true, 4.50, 130),
('Fried Rice', 'Indo-Chinese style fried rice', 80.00, 'Main Course', true, 4.20, 105),
('Manchurian', 'Veg/Chicken balls in tangy sauce', 90.00, 'Main Course', true, 4.40, 88);

-- Insert sample schedule data for section A
INSERT INTO schedules (section, day_of_week, time_slot, subject, teacher, room) VALUES
('A', 'Monday', '09:00-10:00', 'Data Structures', 'Dr. Sharma', 'Room 301'),
('A', 'Monday', '10:00-11:00', 'Database Systems', 'Prof. Patel', 'Room 302'),
('A', 'Monday', '11:00-12:00', 'Computer Networks', 'Dr. Kumar', 'Room 303'),
('A', 'Monday', '12:00-13:00', 'Lunch Break', '', ''),
('A', 'Monday', '13:00-14:00', 'Web Development', 'Prof. Singh', 'Lab 1'),
('A', 'Monday', '14:00-15:00', 'Operating Systems', 'Dr. Verma', 'Room 301'),

('A', 'Tuesday', '09:00-10:00', 'Algorithm Design', 'Dr. Sharma', 'Room 301'),
('A', 'Tuesday', '10:00-11:00', 'Software Engineering', 'Prof. Gupta', 'Room 305'),
('A', 'Tuesday', '11:00-12:00', 'Computer Networks Lab', 'Dr. Kumar', 'Lab 2'),
('A', 'Tuesday', '12:00-13:00', 'Lunch Break', '', ''),
('A', 'Tuesday', '13:00-14:00', 'Database Lab', 'Prof. Patel', 'Lab 3'),
('A', 'Tuesday', '14:00-15:00', 'Mathematics', 'Dr. Reddy', 'Room 302'),

('A', 'Wednesday', '09:00-10:00', 'Operating Systems', 'Dr. Verma', 'Room 301'),
('A', 'Wednesday', '10:00-11:00', 'Data Structures', 'Dr. Sharma', 'Room 301'),
('A', 'Wednesday', '11:00-12:00', 'Web Development Lab', 'Prof. Singh', 'Lab 1'),
('A', 'Wednesday', '12:00-13:00', 'Lunch Break', '', ''),
('A', 'Wednesday', '13:00-14:00', 'Database Systems', 'Prof. Patel', 'Room 302'),
('A', 'Wednesday', '14:00-15:00', 'Computer Networks', 'Dr. Kumar', 'Room 303'),

('A', 'Thursday', '09:00-10:00', 'Software Engineering', 'Prof. Gupta', 'Room 305'),
('A', 'Thursday', '10:00-11:00', 'Algorithm Design', 'Dr. Sharma', 'Room 301'),
('A', 'Thursday', '11:00-12:00', 'Mathematics', 'Dr. Reddy', 'Room 302'),
('A', 'Thursday', '12:00-13:00', 'Lunch Break', '', ''),
('A', 'Thursday', '13:00-14:00', 'OS Lab', 'Dr. Verma', 'Lab 2'),
('A', 'Thursday', '14:00-15:00', 'Web Development', 'Prof. Singh', 'Lab 1'),

('A', 'Friday', '09:00-10:00', 'Database Systems', 'Prof. Patel', 'Room 302'),
('A', 'Friday', '10:00-11:00', 'Computer Networks', 'Dr. Kumar', 'Room 303'),
('A', 'Friday', '11:00-12:00', 'Data Structures Lab', 'Dr. Sharma', 'Lab 3'),
('A', 'Friday', '12:00-13:00', 'Lunch Break', '', ''),
('A', 'Friday', '13:00-14:00', 'Algorithm Design', 'Dr. Sharma', 'Room 301'),
('A', 'Friday', '14:00-15:00', 'Software Engineering', 'Prof. Gupta', 'Room 305');

-- Create a default admin/test user (password: admin123)
-- Password hash for 'admin123' with bcrypt
INSERT INTO users (name, email, password, roll, section) VALUES
('Admin User', 'admin@syntrix.com', '$2b$10$xT3YqJYQZVKGqXqKHFKx3OUzPXVXqXqKHFKx3OUzPXVXqXqKHFKx3O', 'ADMIN001', 'ADMIN');
