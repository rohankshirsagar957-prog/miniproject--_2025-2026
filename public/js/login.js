// Login functionality
const loginForm = document.getElementById('loginForm');
const loading = document.getElementById('loading');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Show loading
  loading.classList.add('show');
  loginForm.style.display = 'none';
  message.classList.remove('show');

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (data.success) {
      // Store login state
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);
      
      // Show success message
      showMessage('Login successful! Redirecting...', 'success');
      
      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = '/dashboard.html';
      }, 1000);
    } else {
      showMessage(data.message || 'Login failed', 'error');
      loading.classList.remove('show');
      loginForm.style.display = 'block';
    }
  } catch (error) {
    console.error('Login error:', error);
    showMessage('Network error. Please try again.', 'error');
    loading.classList.remove('show');
    loginForm.style.display = 'block';
  }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type} show`;
}
