const supabase = require('../config/supabaseClient');

// Save attendance (bulk insert)
const saveAttendance = async (req, res) => {
  try {
    const { date, attendance } = req.body;

    // Validate input
    if (!date || !attendance || !Array.isArray(attendance)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Date and attendance array are required' 
      });
    }

    // Check if attendance already exists for this date
    const { data: existing } = await supabase
      .from('attendance')
      .select('id')
      .eq('date', date)
      .limit(1);

    if (existing && existing.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Attendance already marked for this date' 
      });
    }

    // Prepare attendance records
    const records = attendance.map(item => ({
      student_id: item.student_id,
      date: date,
      status: item.status
    }));

    // Insert attendance records
    const { data, error } = await supabase
      .from('attendance')
      .insert(records)
      .select();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }

    return res.status(201).json({ 
      success: true, 
      message: 'Attendance saved successfully',
      data: data
    });
  } catch (error) {
    console.error('Save attendance error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all attendance or filter by date
const getAttendance = async (req, res) => {
  try {
    const { date } = req.params;

    let query = supabase
      .from('attendance')
      .select(`
        id,
        date,
        status,
        students (
          id,
          name,
          roll_no,
          department
        )
      `)
      .order('date', { ascending: false });

    // Filter by date if provided
    if (date) {
      query = query.eq('date', date);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }

    return res.status(200).json({ 
      success: true, 
      data: data || []
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get today's attendance count
const getTodayAttendanceCount = async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('attendance')
      .select('id', { count: 'exact' })
      .eq('date', today)
      .eq('status', 'Present');

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }

    return res.status(200).json({ 
      success: true, 
      count: data.length
    });
  } catch (error) {
    console.error('Get today attendance error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

module.exports = { saveAttendance, getAttendance, getTodayAttendanceCount };
