# 🎓 Student Attendance System - Demo 1

A full-stack web application for managing student attendance with manual tracking. This is Demo-1, focusing on Student Management and Manual Attendance (NO face recognition).

## 📋 Features

- **Authentication**: Admin login with fixed credentials
- **Dashboard**: Overview with total students and today's attendance count
- **Student Management**: Add, view, and delete students
- **Manual Attendance**: Mark attendance for students by date
- **Attendance Records**: View and filter attendance history

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (Fetch API)

### Backend
- Node.js
- Express.js

### Database
- Supabase (PostgreSQL)

## 📁 Project Structure

```
student-attendance-system/
├── config/
│   └── supabaseClient.js       # Supabase connection setup
├── controllers/
│   ├── authController.js       # Authentication logic
│   ├── studentController.js    # Student CRUD operations
│   └── attendanceController.js # Attendance operations
├── routes/
│   ├── authRoutes.js          # Auth API routes
│   ├── studentRoutes.js       # Student API routes
│   └── attendanceRoutes.js    # Attendance API routes
├── public/
│   ├── css/
│   │   └── style.css          # All styles
│   ├── js/
│   │   ├── login.js
│   │   ├── dashboard.js
│   │   ├── add-student.js
│   │   ├── students.js
│   │   ├── attendance.js
│   │   └── view-attendance.js
│   ├── login.html
│   ├── dashboard.html
│   ├── add-student.html
│   ├── students.html
│   ├── attendance.html
│   └── view-attendance.html
├── .env                       # Environment variables
├── .env.example              # Example env file
├── server.js                 # Main server file
├── package.json
└── README.md
```

## 🗄️ Database Schema

### Table: students
```sql
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  roll_no VARCHAR(50) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Table: attendance
```sql
CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('Present', 'Absent')),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Supabase account

### Step 1: Clone or Create Project
```bash
# If you have the files, navigate to the project directory
cd student-attendance-system
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. Once created, go to **SQL Editor** and run the following SQL:

```sql
-- Create students table
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  roll_no VARCHAR(50) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create attendance table
CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('Present', 'Absent')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_attendance_student ON attendance(student_id);
```

3. Get your Supabase credentials:
   - Go to **Settings** → **API**
   - Copy **Project URL** (SUPABASE_URL)
   - Copy **anon/public** key (SUPABASE_KEY)

### Step 4: Configure Environment Variables

Edit the `.env` file and add your Supabase credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
PORT=3000
```

### Step 5: Run the Application

```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

## 🔐 Login Credentials

```
Username: admin
Password: admin123
```

## 📱 Application Pages

1. **Login** (`/login.html`) - Admin authentication
2. **Dashboard** (`/dashboard.html`) - Overview with stats
3. **Add Student** (`/add-student.html`) - Form to add new students
4. **View Students** (`/students.html`) - List all students with delete option
5. **Mark Attendance** (`/attendance.html`) - Mark attendance for a specific date
6. **View Attendance** (`/view-attendance.html`) - View and filter attendance records

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Students
- `POST /api/students` - Add new student
- `GET /api/students` - Get all students
- `DELETE /api/students/:id` - Delete student

### Attendance
- `POST /api/attendance` - Save attendance (bulk)
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/:date` - Get attendance by specific date
- `GET /api/attendance/today/count` - Get today's present count

## ✨ Features Implemented

✅ Basic admin authentication  
✅ Student CRUD operations  
✅ Manual attendance marking  
✅ Date-wise attendance filtering  
✅ Duplicate attendance prevention  
✅ Loading indicators  
✅ Success/error messages  
✅ Responsive design  
✅ Clean UI with sidebar navigation  

## 🎯 Usage Flow

1. Login with admin credentials
2. Add students via "Add Student" page
3. View all students in "View Students" page
4. Mark attendance for a specific date in "Mark Attendance"
5. View attendance records with date filter in "View Attendance"

## 🔒 Security Notes

- This is a demo application with fixed credentials
- For production, implement proper authentication (JWT, sessions)
- Add input validation and sanitization
- Implement role-based access control
- Use environment variables for sensitive data

## 🐛 Troubleshooting

### Port already in use
```bash
# Change PORT in .env file or kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Supabase connection error
- Verify SUPABASE_URL and SUPABASE_KEY in .env
- Check if tables are created in Supabase
- Ensure RLS (Row Level Security) is disabled for demo

### Students not loading
- Check browser console for errors
- Verify API endpoints are working
- Check Supabase table has data

## 📝 Future Enhancements (Demo-2)

- Face recognition integration
- Automated attendance marking
- Student photo upload
- Attendance reports and analytics
- Email notifications
- Export to Excel/PDF

## 👨‍💻 Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## 📄 License

This is a demo project for educational purposes.

---

**Note**: This is Demo-1 without face recognition. Face recognition will be implemented in Demo-2.
