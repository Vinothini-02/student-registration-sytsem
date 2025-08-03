const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcrypt');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
    secret: 'student-registration-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// MySQL Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'vinothini17?', // Change this to your MySQL password
    database: 'student_registration_db'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        return;
    }
    console.log('Connected to MySQL database');
    
    // Create database and tables if they don't exist
    initializeDatabase();
});

// Initialize database and tables
function initializeDatabase() {
    // Create students table
    const createStudentsTable = `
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
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    // Create admin users table
    const createAdminTable = `
        CREATE TABLE IF NOT EXISTS admin_users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    
    db.query(createStudentsTable, (err) => {
        if (err) console.error('Error creating students table:', err);
        else console.log('Students table ready');
    });
    
    db.query(createAdminTable, (err) => {
        if (err) console.error('Error creating admin table:', err);
        else {
            console.log('Admin table ready');
            // Create default admin user
            createDefaultAdmin();
        }
    });
}

// Create default admin user
async function createDefaultAdmin() {
    const defaultUsername = 'admin';
    const defaultPassword = 'admin123';
    
    // Check if admin already exists
    db.query('SELECT * FROM admin_users WHERE username = ?', [defaultUsername], async (err, results) => {
        if (err) {
            console.error('Error checking admin user:', err);
            return;
        }
        
        if (results.length === 0) {
            // Create default admin
            const hashedPassword = await bcrypt.hash(defaultPassword, 10);
            db.query('INSERT INTO admin_users (username, password) VALUES (?, ?)', 
                [defaultUsername, hashedPassword], (err) => {
                if (err) console.error('Error creating default admin:', err);
                else console.log('Default admin created - Username: admin, Password: admin123');
            });
        }
    });
}

// Routes

// Serve main registration page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve admin login page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin-login.html'));
});

// Serve admin dashboard
app.get('/admin-dashboard', (req, res) => {
    if (!req.session.isAdmin) {
        return res.redirect('/admin');
    }
    res.sendFile(path.join(__dirname, 'public', 'admin-dashboard.html'));
});

// Student registration endpoint
app.post('/api/register', (req, res) => {
    const {
        student_id,
        first_name,
        last_name,
        email,
        phone,
        date_of_birth,
        gender,
        address,
        course,
        year_of_study
    } = req.body;
    
    // Validation
    if (!student_id || !first_name || !last_name || !email || !phone || 
        !date_of_birth || !gender || !address || !course || !year_of_study) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Insert student data
    const query = `
        INSERT INTO students (student_id, first_name, last_name, email, phone, 
                            date_of_birth, gender, address, course, year_of_study)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.query(query, [student_id, first_name, last_name, email, phone, 
                    date_of_birth, gender, address, course, year_of_study], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Student ID or Email already exists' });
            }
            console.error('Registration error:', err);
            return res.status(500).json({ error: 'Registration failed' });
        }
        
        res.json({ success: true, message: 'Student registered successfully' });
    });
});

// Admin login endpoint
app.post('/api/admin/login', async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }
    
    db.query('SELECT * FROM admin_users WHERE username = ?', [username], async (err, results) => {
        if (err) {
            console.error('Login error:', err);
            return res.status(500).json({ error: 'Login failed' });
        }
        
        if (results.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const admin = results[0];
        const isValidPassword = await bcrypt.compare(password, admin.password);
        
        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        req.session.isAdmin = true;
        req.session.adminId = admin.id;
        res.json({ success: true, message: 'Login successful' });
    });
});

// Admin logout endpoint
app.post('/api/admin/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Get all students (admin only)
app.get('/api/admin/students', (req, res) => {
    if (!req.session.isAdmin) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const query = 'SELECT * FROM students ORDER BY created_at DESC';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching students:', err);
            return res.status(500).json({ error: 'Failed to fetch students' });
        }
        
        res.json(results);
    });
});

// Delete student (admin only)
app.delete('/api/admin/students/:id', (req, res) => {
    if (!req.session.isAdmin) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    
    const studentId = req.params.id;
    
    db.query('DELETE FROM students WHERE id = ?', [studentId], (err, result) => {
        if (err) {
            console.error('Error deleting student:', err);
            return res.status(500).json({ error: 'Failed to delete student' });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Student not found' });
        }
        
        res.json({ success: true, message: 'Student deleted successfully' });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Student Registration System is ready!');
});