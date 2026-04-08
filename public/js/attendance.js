// Mark attendance functionality
document.addEventListener('DOMContentLoaded', () => {
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = '/login-new.html';
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  document.getElementById('attendanceDate').value = today;

  loadStudents();

  document.getElementById('submitAttendance').addEventListener('click', submitAttendance);
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});

async function loadStudents() {
  const loading = document.getElementById('loading');
  const container = document.getElementById('studentsContainer');
  const noData = document.getElementById('noData');
  const list = document.getElementById('attendanceList');

  loading.classList.add('show');
  container.style.display = 'none';
  noData.style.display = 'none';

  try {
    const response = await fetch('/api/students');
    const data = await response.json();

    if (data.success && data.data.length > 0) {
      list.innerHTML = '';
      
      data.data.forEach(student => {
        const item = document.createElement('div');
        item.className = 'student-item';
        item.innerHTML = `
          <div class="student-info" style="flex: 1;">
            <strong>${student.name}</strong>
            <span>Roll No: ${student.roll_no} | ${student.department}</span>
          </div>
          <div class="attendance-options">
            <label class="radio-option present">
              <input type="radio" name="attendance_${student.id}" value="Present" data-student-id="${student.id}" checked>
              <span>✓ Present</span>
            </label>
            <label class="radio-option absent">
              <input type="radio" name="attendance_${student.id}" value="Absent" data-student-id="${student.id}">
              <span>✗ Absent</span>
            </label>
          </div>
        `;
        list.appendChild(item);
      });

      container.style.display = 'block';
    } else {
      noData.style.display = 'block';
    }
  } catch (error) {
    console.error('Error loading students:', error);
    showMessage('Failed to load students', 'error');
  } finally {
    loading.classList.remove('show');
  }
}


async function submitAttendance() {
  const date = document.getElementById('attendanceDate').value;
  
  if (!date) {
    showMessage('Please select a date', 'error');
    return;
  }

  const allRadios = document.querySelectorAll('#attendanceList input[type="radio"]:checked');
  const attendance = [];

  console.log('Total checked radios:', allRadios.length);

  allRadios.forEach(radio => {
    const studentId = parseInt(radio.getAttribute('data-student-id'));
    const status = radio.value;
    
    console.log('Student ID:', studentId, 'Status:', status);
    
    attendance.push({
      student_id: studentId,
      status: status
    });
  });

  if (attendance.length === 0) {
    showMessage('No students to mark attendance', 'error');
    return;
  }

  console.log('Submitting attendance:', { date, attendance });

  const loading = document.getElementById('loading');
  const submitBtn = document.getElementById('submitAttendance');
  
  loading.classList.add('show');
  submitBtn.disabled = true;

  try {
    const response = await fetch('/api/attendance', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ date, attendance })
    });

    const data = await response.json();
    console.log('Server response:', data);

    if (data.success) {
      showMessage('✅ Attendance saved successfully!', 'success');
      setTimeout(() => {
        window.location.href = '/view-attendance.html';
      }, 1500);
    } else {
      showMessage(data.message || 'Failed to save attendance', 'error');
      submitBtn.disabled = false;
    }
  } catch (error) {
    console.error('Error saving attendance:', error);
    showMessage('Network error. Please try again.', 'error');
    submitBtn.disabled = false;
  } finally {
    loading.classList.remove('show');
  }
}

function showMessage(text, type) {
  const message = document.getElementById('message');
  message.textContent = text;
  message.className = `message ${type} show`;
  message.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => {
    message.classList.remove('show');
  }, 5000);
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = '/login-new.html';
}
