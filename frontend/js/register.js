

// Theme toggle (optional, if you have already)
const themeToggle = document.getElementById('themeToggle');
const applyTheme = theme => {
  if(theme==='dark') document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');
  if(themeToggle) themeToggle.textContent = theme==='dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};
applyTheme(localStorage.getItem('theme') || 'light');
themeToggle?.addEventListener('click', () => applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark'));

// Registration form
const registerForm = document.getElementById('registerForm');

registerForm?.addEventListener('submit', async e => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();
  const role = document.getElementById('role').value;

  if(password !== confirmPassword) return alert('Passwords do not match!');

  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });

    const data = await res.json();
    if(!res.ok) return alert(data.message || 'Registration failed');

    alert('✅ Registration successful! Redirecting to login...');
    window.location.href = 'login.html';

  } catch(err) {
    console.error(err);
    alert('Server error, please try again later.');
  }
});




