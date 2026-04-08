// View students functionality
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = '/login-new.html';
    return;
  }

  loadStudents();

  // Logout functionality
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});

async function loadStudents() {
  const loading = document.getElementById('loading');
  const table = document.getElementById('studentsTable');
  const noData = document.getElementById('noData');
  const tbody = document.getElementById('studentsTableBody');

  loading.classList.add('show');
  table.style.display = 'none';
  noData.style.display = 'none';

  try {
    const response = await fetch('/api/students');
    const data = await response.json();

    if (data.success && data.data.length > 0) {
      tbody.innerHTML = '';
      
      data.data.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${student.roll_no}</td>
          <td>${student.name}</td>
          <td>${student.department}</td>
          <td>${student.email}</td>
          <td>
            <button class="action-btn delete-btn" onclick="deleteStudent(${student.id}, '${student.name}')">Delete</button>
          </td>
        `;
        tbody.appendChild(row);
      });

      table.style.display = 'table';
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

async function deleteStudent(id, name) {
  if (!confirm(`Are you sure you want to delete ${name}?`)) {
    return;
  }

  try {
    const response = await fetch(`/api/students/${id}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (data.success) {
      showMessage('Student deleted successfully', 'success');
      loadStudents();
    } else {
      showMessage(data.message || 'Failed to delete student', 'error');
    }
  } catch (error) {
    console.error('Error deleting student:', error);
    showMessage('Network error. Please try again.', 'error');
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
