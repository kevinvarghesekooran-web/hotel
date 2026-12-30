/* =========================================================
   Aurelia Haven - Admin Dashboard Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('admin');
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'login.html';
    return;
  }

  renderKPIs();
  renderAdminBookings();
  renderAdminClients();
  renderAdminRooms();

  document.getElementById('adminSearch').addEventListener('input', renderAdminBookings);
  document.getElementById('adminStatusFilter').addEventListener('change', renderAdminBookings);
});

function renderKPIs() {
  const bookings = getBookings();
  const users = getUsers().filter(u => u.role === 'guest');
  const confirmed = bookings.filter(b => b.status === 'confirmed');
  const revenue = confirmed.reduce((sum, b) => sum + b.totalPrice, 0);

  document.getElementById('kpiRevenue').textContent = `$${revenue.toLocaleString()}`;
  document.getElementById('kpiBookings').textContent = confirmed.length;
  document.getElementById('kpiClients').textContent = users.length;
  document.getElementById('kpiRooms').textContent = ROOMS.length;
}

function renderAdminBookings() {
  const query = document.getElementById('adminSearch').value.trim().toLowerCase();
  const statusFilter = document.getElementById('adminStatusFilter').value;
  const bookings = getBookings().filter(b => {
    const matchText = b.id.toLowerCase().includes(query) ||
      b.userName.toLowerCase().includes(query) ||
      b.roomName.toLowerCase().includes(query);
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchText && matchStatus;
  });

  const tbody = document.getElementById('adminBookingsBody');
  if (!bookings.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:1.5rem;">No matching bookings found.</td></tr>';
    return;
  }

  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.userName}<br><small style="color:var(--text-muted)">${b.userEmail}</small></td>
      <td>${b.roomName}</td>
      <td>${b.checkInDate} (${b.checkInTime}) → ${b.checkOutDate} (${b.checkOutTime})</td>
      <td>$${b.totalPrice}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
      <td>
        ${b.status === 'confirmed'
          ? `<button class="btn btn-danger btn-sm" onclick="adminCancel('${b.id}')">Cancel</button>`
          : '<span style="color:var(--text-muted); font-size:0.82rem;">—</span>'}
      </td>
    </tr>
  `).join('');
}

function adminCancel(id) {
  const bookings = getBookings();
  const target = bookings.find(b => b.id === id);
  if (target) {
    target.status = 'cancelled';
    saveBookings(bookings);
    renderKPIs();
    renderAdminBookings();
  }
}

function renderAdminClients() {
  const users = getUsers().filter(u => u.role === 'guest');
  const bookings = getBookings();
  const tbody = document.getElementById('adminClientsBody');

  tbody.innerHTML = users.map(u => {
    const count = bookings.filter(b => b.userEmail.toLowerCase() === u.email.toLowerCase()).length;
    return `
      <tr>
        <td>${u.id}</td>
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td>${u.phone || '—'}</td>
        <td>${u.createdAt}</td>
        <td>${count}</td>
      </tr>
    `;
  }).join('');
}

function renderAdminRooms() {
  const bookings = getBookings();
  const tbody = document.getElementById('adminRoomsBody');

  tbody.innerHTML = ROOMS.map(r => {
    const activeCount = bookings.filter(b => b.roomId === r.id && b.status === 'confirmed').length;
    return `
      <tr>
        <td>${r.id}</td>
        <td><strong>${r.name}</strong></td>
        <td>${r.category}</td>
        <td>$${r.price} / night</td>
        <td>${r.guests} guests</td>
        <td>${activeCount} active</td>
      </tr>
    `;
  }).join('');
}
