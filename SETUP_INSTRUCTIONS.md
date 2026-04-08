# 🚀 Quick Setup Instructions

## Step-by-Step Setup Guide

### 1️⃣ Install Node.js Dependencies

Open terminal in project folder and run:

```bash
npm install
```

This will install:
- express
- cors
- dotenv
- @supabase/supabase-js

### 2️⃣ Setup Supabase Database

#### Create Supabase Account
1. Go to https://supabase.com
2. Sign up or login
3. Click "New Project"
4. Fill in project details and wait for setup

#### Create Database Tables
1. In your Supabase project, go to **SQL Editor**
2. Click "New Query"
3. Copy and paste this SQL:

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

-- Create indexes
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_attendance_student ON attendance(student_id);
```

4. Click "Run" to execute

#### Get Supabase Credentials
1. Go to **Settings** → **API**
2. Copy these two values:
   - **Project URL** (looks like: https://xxxxx.supabase.co)
   - **anon public** key (long string starting with eyJ...)

### 3️⃣ Configure Environment Variables

1. Open the `.env` file in your project
2. Replace the placeholder values:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_anon_key_here
PORT=3000
```

### 4️⃣ Run the Application

```bash
npm start
```

You should see:
```
✅ Server running on http://localhost:3000
📁 Serving static files from: /path/to/public
```

### 5️⃣ Access the Application

Open your browser and go to:
```
http://localhost:3000
```

Login with:
- **Username**: admin
- **Password**: admin123

## 🎯 Quick Test

1. Login with admin credentials
2. Go to "Add Student"
3. Add a test student:
   - Name: John Doe
   - Roll No: CS001
   - Department: Computer Science
   - Email: john@example.com
4. Go to "View Students" - you should see the student
5. Go to "Mark Attendance" - mark the student present
6. Go to "View Attendance" - see the attendance record

## ⚠️ Common Issues

### Issue: "Cannot find module 'express'"
**Solution**: Run `npm install`

### Issue: "Missing Supabase credentials"
**Solution**: Check your `.env` file has correct SUPABASE_URL and SUPABASE_KEY

### Issue: "Port 3000 already in use"
**Solution**: Change PORT in .env to 3001 or kill the process using port 3000

### Issue: "Failed to load students"
**Solution**: 
- Check Supabase tables are created
- Verify .env credentials are correct
- Check browser console for errors

## 📞 Need Help?

Check the main README.md for detailed documentation and troubleshooting.

---

**That's it! You're ready to use the Student Attendance System! 🎉**
