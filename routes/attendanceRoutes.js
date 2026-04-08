const express = require('express');
const router = express.Router();
const { saveAttendance, getAttendance, getTodayAttendanceCount } = require('../controllers/attendanceController');

// POST /api/attendance - Save attendance
router.post('/', saveAttendance);

// GET /api/attendance - Get all attendance
router.get('/', getAttendance);

// GET /api/attendance/today/count - Get today's attendance count
router.get('/today/count', getTodayAttendanceCount);

// GET /api/attendance/:date - Get attendance by date
router.get('/:date', getAttendance);

module.exports = router;
