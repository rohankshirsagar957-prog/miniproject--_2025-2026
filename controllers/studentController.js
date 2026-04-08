const supabase = require('../config/supabaseClient');

// Add new student
const addStudent = async (req, res) => {
  try {
    const { name, roll_no, department, email } = req.body;

    // Validate input
    if (!name || !roll_no || !department || !email) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required' 
      });
    }

    // Insert student into database
    const { data, error } = await supabase
      .from('students')
      .insert([{ name, roll_no, department, email }])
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
      message: 'Student added successfully',
      data: data[0]
    });
  } catch (error) {
    console.error('Add student error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('roll_no', { ascending: true });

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
    console.error('Get students error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ 
        success: false, 
        message: 'Student ID is required' 
      });
    }

    const { error } = await supabase
      .from('students')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ 
        success: false, 
        message: error.message 
      });
    }

    return res.status(200).json({ 
      success: true, 
      message: 'Student deleted successfully' 
    });
  } catch (error) {
    console.error('Delete student error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

module.exports = { addStudent, getAllStudents, deleteStudent };
