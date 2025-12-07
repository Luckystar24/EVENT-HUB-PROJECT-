/*
// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const applyTheme = theme => {
  if(theme==='dark') document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');
  if(themeToggle) themeToggle.textContent = theme==='dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};
applyTheme(localStorage.getItem('theme') || 'light');
themeToggle?.addEventListener('click', () => applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark'));
/*
// frontend/js/login.js

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(`❌ ${data.message || "Login failed"}`);
      return;
    }

    // ✅ Save all needed user info to localStorage
    localStorage.setItem("jwtToken", data.token);
    localStorage.setItem("userId", data.user.id);
    localStorage.setItem("username", data.user.name);
    localStorage.setItem("userEmail", data.user.email);

    console.log("✅ Logged in:", data.user);
    alert(`Welcome ${data.user.name}!`);
    window.location.href = "user.html"; // Redirect to user dashboard
  } catch (err) {
    console.error("⚠️ Error during login:", err);
    alert("⚠️ Server error. Please try again.");
  }
});

*/



/*

// frontend/js/login.js

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(`❌ ${data.message || "Login failed"}`);
      return;
    }

    // ✅ Save all needed user info to localStorage
    localStorage.setItem("jwtToken", data.token);
    localStorage.setItem("userId", data.user.id);
    localStorage.setItem("username", data.user.name);
    localStorage.setItem("userEmail", data.user.email);
    localStorage.setItem("userRole", data.user.role);

    console.log("✅ Logged in as:", data.user);

    alert(`Welcome ${data.user.name}!`);

    // ✅ Redirect based on role
    if (data.user.role === "admin") {
      window.location.href = "admin-dashboard.html";
    } else {
      window.location.href = "user-dashboard.html";
    }

  } catch (err) {
    console.error("⚠️ Error during login:", err);
    alert("⚠️ Server error. Please try again.");
  }
});*/

/*

// Login form
const loginForm = document.getElementById('loginForm');

loginForm?.addEventListener('submit', async e => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if(!res.ok) return alert(data.message || 'Login failed');

    // Save JWT and user info
    localStorage.setItem('jwtToken', data.token);
    localStorage.setItem('loggedInUser', JSON.stringify(data.user));

    alert('✅ Login successful! Redirecting...');

    // Redirect based on role
    if(data.user.role === 'Admin') window.location.href = 'admin.html';
    else window.location.href = 'user.html';

  } catch(err) {
    console.error(err);
    alert('Server error, please try again later.');
  }
});
*/





// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById('themeToggle');
const applyTheme = (theme) => {
  if (theme === 'dark') document.body.classList.add('dark-mode');
  else document.body.classList.remove('dark-mode');

  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
};
applyTheme(localStorage.getItem('theme') || 'light');
themeToggle?.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark-mode') ? 'light' : 'dark');
});

// ==================== LOGIN FUNCTION ====================
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("⚠️ Please enter both email and password");
    return;
  }

  try {
    console.log("🔄 Logging in...");

    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log("🔍 Login Response:", data);

    if (!response.ok) {
      alert(`❌ ${data.message || "Login failed"}`);
      return;
    }

    // Validate that backend returns role
    if (!data.user || !data.user.role) {
      alert("⚠️ Login response missing role information. Please check backend!");
      console.error("Role missing in response:", data);
      return;
    }

    // Save everything in localStorage
    localStorage.setItem("jwtToken", data.token);
    localStorage.setItem("userId", data.user.id);
    localStorage.setItem("username", data.user.name);
    localStorage.setItem("userEmail", data.user.email);
    localStorage.setItem("userRole", data.user.role);

    console.log("🧠 Saved to localStorage:", {
      id: data.user.id,
      name: data.user.name,
      email: data.user.email,
      role: data.user.role,
    });

    alert(`✅ Welcome ${data.user.name}! Logged in as ${data.user.role}`);

    // Redirect based on role
    if (data.user.role.toLowerCase() === "admin") {
      console.log("➡️ Redirecting to Admin Dashboard...");
      window.location.href = "admin.html"; // ✅ your admin dashboard file
    } else if (data.user.role.toLowerCase() === "user") {
      console.log("➡️ Redirecting to User Dashboard...");
      window.location.href = "user.html"; // ✅ your user dashboard file
    } else {
      console.warn("⚠️ Unknown role:", data.user.role);
      alert("⚠️ Unknown role. Please contact admin.");
    }

  } catch (err) {
    console.error("⚠️ Login error:", err);
    alert("⚠️ Server error. Please try again later.");
  }
});

// ==================== AUTO-REDIRECT IF ALREADY LOGGED IN ====================
window.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("jwtToken");
  const role = localStorage.getItem("userRole");

  if (token && role) {
    console.log("🔄 Already logged in as:", role);
    if (role.toLowerCase() === "admin") window.location.href = "admin.html";
    else if (role.toLowerCase() === "user") window.location.href = "user.html";
  }
});
