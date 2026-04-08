// View attendance functionality
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = '/login-new.html';
    return;
  }

  loadAttendance();

  document.getElementById('filterBtn').addEventListener('click', () => {
    const date = document.getElementById('filterDate').value;
    if (date) {
      loadAttendance(date);
    } else {
      showMessage('Please select a date to filter', 'error');
    }
  });

  document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('filterDate').value = '';
    loadAttendance();
  });

  // Logout functionality
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});

async function loadAttendance(date = null) {
  const loading = document.getElementById('loading');
  const table = document.getElementById('attendanceTable');
  const noData = document.getElementById('noData');
  const tbody = document.getElementById('attendanceTableBody');

  loading.classList.add('show');
  table.style.display = 'none';
  noData.style.display = 'none';

  try {
    const url = date ? `/api/attendance/${date}` : '/api/attendance';
    const response = await fetch(url);
    const data = await response.json();

    if (data.success && data.data.length > 0) {
      tbody.innerHTML = '';
      
      data.data.forEach(record => {
        const row = document.createElement('tr');
        const statusClass = record.status === 'Present' ? 'status-present' : 'status-absent';
        
        row.innerHTML = `
          <td>${record.date}</td>
          <td>${record.students.roll_no}</td>
          <td>${record.students.name}</td>
          <td>${record.students.department}</td>
          <td><span class="status-badge ${statusClass}">${record.status}</span></td>
        `;
        tbody.appendChild(row);
      });

      table.style.display = 'table';
    } else {
      noData.style.display = 'block';
    }
  } catch (error) {
    console.error('Error loading attendance:', error);
    showMessage('Failed to load attendance records', 'error');
  } finally {
    loading.classList.remove('show');
  }
}

function showMessage(text, type) {
  const message = document.getElementById('message');
  message.textContent = text;
  message.className = `message ${type} show`;
  setTimeout(() => {
    message.classList.remove('show');
  }, 3000);
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = '/login-new.html';
}
