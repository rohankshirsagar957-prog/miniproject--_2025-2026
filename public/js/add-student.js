// Add student functionality
document.addEventListener('DOMContentLoaded', () => {
  // Check if user is logged in
  if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = '/login-new.html';
    return;
  }

  const form = document.getElementById('addStudentForm');
  const loading = document.getElementById('loading');
  const message = document.getElementById('message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      name: document.getElementById('name').value,
      roll_no: document.getElementById('roll_no').value,
      department: document.getElementById('department').value,
      email: document.getElementById('email').value
    };

    // Show loading
    loading.classList.add('show');
    form.style.display = 'none';
    message.classList.remove('show');

    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        showMessage('Student added successfully!', 'success');
        form.reset();
        setTimeout(() => {
          message.classList.remove('show');
        }, 3000);
      } else {
        showMessage(data.message || 'Failed to add student', 'error');
      }
    } catch (error) {
      console.error('Error adding student:', error);
      showMessage('Network error. Please try again.', 'error');
    } finally {
      loading.classList.remove('show');
      form.style.display = 'block';
    }
  });

  // Logout functionality
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
});

function showMessage(text, type) {
  const message = document.getElementById('message');
  message.textContent = text;
  message.className = `message ${type} show`;
}

function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('username');
  window.location.href = '/login-new.html';
}
