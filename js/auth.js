/* =========================================================
   Aurelia Haven - Login & Registration Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('login');

  const tabs = document.querySelectorAll('.tab-btn');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const authAlert = document.getElementById('authAlert');

  function showAlert(msg, type = 'error') {
    authAlert.textContent = msg;
    authAlert.className = `alert show alert-${type}`;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      loginForm.style.display = target === 'login' ? 'block' : 'none';
      registerForm.style.display = target === 'register' ? 'block' : 'none';
      authAlert.className = 'alert';
    });
  });

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = getUsers();
    const matched = users.find(u => u.email.toLowerCase() === email && u.password === password);

    if (!matched) {
      showAlert('Invalid email or password. Please check the demo accounts below.');
      return;
    }

    setCurrentUser(matched);
    if (matched.role === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'rooms.html';
    }
  });

  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;

    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === email)) {
      showAlert('An account with this email already exists.');
      return;
    }

    const newUser = {
      id: 'USR-' + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      phone,
      password,
      role: 'guest',
      createdAt: new Date().toISOString().slice(0, 10)
    };

    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    window.location.href = 'rooms.html';
  });
});
