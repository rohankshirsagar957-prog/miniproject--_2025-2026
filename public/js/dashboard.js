// Dashboard functionality
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = '/login-new.html';
    return;
  }

  // Load dashboard data
  loadDashboardData();

  // Logout functionality
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});

async function loadDashboardData() {
  try {
    // Fetch total students
    const studentsResponse = await fetch('/api/students');
    const studentsData = await studentsResponse.json();
    
    if (studentsData.success) {
      document.getElementById('totalStudents').textContent = studentsData.data.length;
    }

    // Fetch today's attendance count
    const attendanceResponse = await fetch('/api/attendance/today/count');
    const attendanceData = await attendanceResponse.json();
    
    if (attendanceData.success) {
      document.getElementById('todayAttendance').textContent = attendanceData.count;
    }
  } catch (error) {
    console.error('Error loading dashboard data:', error);
  }
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = '/login-new.html';
}
