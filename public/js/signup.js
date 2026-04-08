// Signup functionality
const signupForm = document.getElementById('signupForm');
const loading = document.getElementById('loading');
const message = document.getElementById('message');

signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const fullname = document.getElementById('fullname').value;
  const email = document.getElementById('email').value;
  const username = document.getElementById('signup-username').value;
  const password = document.getElementById('signup-password').value;
  const confirmPassword = document.getElementById('confirm-password').value;

  // Validation
  if (password !== confirmPassword) {
    showMessage('Passwords do not match!', 'error');
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters long', 'error');
    return;
  }

  // Show loading
  loading.classList.add('show');
  signupForm.style.display = 'none';
  message.classList.remove('show');

  try {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ fullname, email, username, password })
    });

    const data = await response.json();

    if (data.success) {
      // Store email for OTP verification
      localStorage.setItem('verificationEmail', email);
      localStorage.setItem('pendingUsername', username);
      
      showMessage('Account created! Redirecting to OTP verification...', 'success');
      
      setTimeout(() => {
        window.location.href = '/otp-verification.html';
      }, 1500);
    } else {
      showMessage(data.message || 'Signup failed', 'error');
      loading.classList.remove('show');
      signupForm.style.display = 'block';
    }
  } catch (error) {
    console.error('Signup error:', error);
    showMessage('Network error. Please try again.', 'error');
    loading.classList.remove('show');
    signupForm.style.display = 'block';
  }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type} show`;
}
