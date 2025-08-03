# Student Registration System

A complete web-based student registration system with MySQL database integration, featuring a user-friendly registration form and an admin dashboard to manage student records.

## Features

### Student Registration
- **Responsive Web Form**: Clean, modern interface for student registration
- **Comprehensive Data Collection**: Personal, contact, and academic information
- **Client-side Validation**: Real-time form validation and user feedback
- **Secure Data Submission**: Form data securely transmitted to backend

### Admin Dashboard
- **Secure Authentication**: Admin login system with session management
- **Student Records Management**: View, search, and delete student records
- **Real-time Statistics**: Dashboard showing total students, daily registrations, and course distribution
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Backend Features
- **RESTful API**: Clean API endpoints for all operations
- **MySQL Integration**: Secure database storage with proper indexing
- **Session Management**: Secure admin authentication with sessions
- **Input Validation**: Server-side validation for all data inputs
- **Error Handling**: Comprehensive error handling and user feedback

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: bcrypt for password hashing, express-session for session management
- **Additional**: CORS for cross-origin requests

## Prerequisites

Before running this project, make sure you have the following installed:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MySQL** (v8.0 or higher) - [Download here](https://mysql.com/downloads/)
3. **VS Code** (recommended) - [Download here](https://code.visualstudio.com/)

## Installation & Setup

### 1. Create Project Directory
```bash
mkdir student-registration-system
cd student-registration-system
```

### 2. Create Project Structure
Create the following folder structure:
```
student-registration-system/
├── server.js
├── package.json
├── database-setup.sql
├── README.md
└── public/
    ├── index.html
    ├── admin-login.html
    └── admin-dashboard.html
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Setup MySQL Database

**Option A: Using MySQL Command Line**
```bash
# Login to MySQL
mysql -u root -p

# Run the database setup script
source database-setup.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open the `database-setup.sql` file
4. Execute the script

**Option C: Manual Setup**
1. Create database: `student_registration_db`
2. Run the SQL commands from `database-setup.sql`

### 5. Configure Database Connection

Open `server.js` and update the MySQL connection settings if needed:
```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',           // Your MySQL username
    password: '',           // Your MySQL password
    database: 'student_registration_db'
});
```

### 6. Start the Application
```bash
# For development (with auto-restart)
npm run dev

# For production
npm start
```

The application will start on `http://localhost:3000`

## Usage

### For Students
1. Navigate to `http://localhost:3000`
2. Fill out the registration form with your information
3. Click "Register Student" to submit
4. You'll receive confirmation of successful registration

### For Administrators
1. Navigate to `http://localhost:3000/admin`
2. Login with default credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
3. View and manage student records from the dashboard
4. Use the search functionality to find specific students
5. Delete student records if necessary

## API Endpoints

### Student Registration
- `POST /api/register` - Register a new student

### Admin Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/admin/logout` - Admin logout

### Admin Operations
- `GET /api/admin/students` - Get all student records
- `DELETE /api/admin/students/:id` - Delete a student record

## Database Schema

### Students Table
```sql
CREATE TABLE students (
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
);
```

### Admin Users Table
```sql
CREATE TABLE admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Security Features

1. **Password Hashing**: Admin passwords are hashed using bcrypt
2. **Session Management**: Secure session-based authentication
3. **Input Validation**: Both client-side and server-side validation
4. **SQL Injection Prevention**: Parameterized queries
5. **CORS Configuration**: Proper cross-origin resource sharing setup

## Customization

### Adding New Courses
Update the course options in `public/index.html`:
```html
<select id="course" name="course" required>
    <option value="">Select Course</option>
    <option value="Your New Course">Your New Course</option>
    <!-- Add more courses here -->
</select>
```

### Changing Admin Credentials
1. Hash your new password using bcrypt
2. Update the admin_users table in MySQL
3. Or create a new admin through the database

### Styling Customization
- Modify CSS in the `<style>` sections of HTML files
- Colors, fonts, and layouts can be easily customized
- Responsive breakpoints can be adjusted for different screen sizes

## Troubleshooting

### Common Issues

**1. Database Connection Error**
- Verify MySQL is running
- Check database credentials in `server.js`
- Ensure the database exists

**2. Port Already in Use**
- Change the PORT in `server.js` or kill the process using port 3000
- Use: `lsof -ti:3000 | xargs kill`

**3. Admin Login Issues**
- Verify the admin user exists in the database
- Check if password hashing is working correctly

**4. Form Submission Errors**
- Check browser console for JavaScript errors
- Verify all required fields are filled
- Check network tab for API response errors

### Development Tips

1. Use `npm run dev` for development with auto-restart
2. Check browser console for frontend errors
3. Monitor server console for backend errors
4. Use MySQL Workbench to inspect database contents
5. Test API endpoints using tools like Postman

## Future Enhancements

Potential improvements for the system:

1. **Email Notifications**: Send confirmation emails to students
2. **File Upload**: Allow students to upload documents
3. **Bulk Operations**: Import/export student data via CSV
4. **Advanced Search**: Filters by course, year, registration date
5. **Student Portal**: Allow students to update their information
6. **Reporting**: Generate various reports and analytics
7. **Role Management**: Different admin levels with varying permissions

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions:
1. Check this README for common solutions
2. Review the code comments for implementation details
3. Test with the provided sample data
4. Ensure all prerequisites are properly installed

---

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin123`

**Remember to change the default admin password in a production environment!**