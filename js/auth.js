/* =========================================================
   Aurelia Haven v2 - Login & Registration Controller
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

  function redirectAfterAuth(user) {
    const pendingRoom = localStorage.getItem(STORAGE_KEYS.pendingRoom);
    if (pendingRoom && user.role === 'guest') {
      window.location.href = `rooms.html?room=${pendingRoom}`;
      return;
    }
    window.location.href = user.role === 'admin' ? 'admin.html' : 'rooms.html';
  }

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const matched = AuthService.getUsers().find(u => u.email.toLowerCase() === email && u.password === password);
    if (!matched) return showAlert('Invalid email or password.');
    AuthService.setCurrentUser(matched);
    redirectAfterAuth(matched);
  });

  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const users = AuthService.getUsers();
    if (users.some(u => u.email.toLowerCase() === email)) return showAlert('An account with this email already exists.');

    const newUser = {
      id: 'USR-' + Math.floor(1000 + Math.random() * 9000),
      name, email, phone, password, role: 'guest',
      createdAt: new Date().toISOString().slice(0, 10)
    };
    users.push(newUser);
    AuthService.saveUsers(users);
    AuthService.setCurrentUser(newUser);
    redirectAfterAuth(newUser);
  });
});
