-- Student Registration System Database Setup
-- Run this script in MySQL to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS student_registration_db;
USE student_registration_db;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20) UNIQUE NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    date_of_birth DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    address TEXT NOT NULL,
    course VARCHAR(100) NOT NULL,
    year_of_study INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_student_id (student_id),
    INDEX idx_email (email),
    INDEX idx_course (course)
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT IGNORE INTO admin_users (username, password) 
VALUES ('admin', 'admin123');

-- Sample data for testing (optional)
INSERT IGNORE INTO students (student_id, first_name, last_name, email, phone, date_of_birth, gender, address, course, year_of_study) 
VALUES 
('STU2024001', 'John', 'Doe', 'john.doe@example.com', '+1234567890', '2000-05-15', 'Male', '123 Main St, City, State', 'Computer Science', 2),
('STU2024002', 'Jane', 'Smith', 'jane.smith@example.com', '+1234567891', '1999-08-22', 'Female', '456 Oak Ave, City, State', 'Information Technology', 3),
('STU2024003', 'Mike', 'Johnson', 'mike.johnson@example.com', '+1234567892', '2001-12-10', 'Male', '789 Pine Rd, City, State', 'Software Engineering', 1);

-- Show tables created
SHOW TABLES;

-- Display sample data
SELECT 'Students Table:' as '';
SELECT * FROM students;

SELECT 'Admin Users Table:' as '';
SELECT username, created_at FROM admin_users;