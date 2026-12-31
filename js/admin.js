/* =========================================================
   Aurelia Haven v2 - Admin Dashboard Controller
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('admin');
  const user = AuthService.getCurrentUser();
  if (!user || user.role !== 'admin') return window.location.href = 'login.html';

  renderAllAdmin();

  document.getElementById('adminSearch').addEventListener('input', renderAdminBookings);
  document.getElementById('adminStatusFilter').addEventListener('change', renderAdminBookings);

  document.getElementById('exportBookingsBtn').addEventListener('click', () => {
    downloadCSV('aurelia-bookings.csv', BookingService.getBookings());
  });
  document.getElementById('exportClientsBtn').addEventListener('click', () => {
    const clients = AuthService.getUsers().filter(u => u.role === 'guest').map(({ password, ...rest }) => rest);
    downloadCSV('aurelia-clients.csv', clients);
  });
  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    if (!confirm('Reset all demo users and bookings back to default?')) return;
    resetDemoData();
    renderAllAdmin();
  });
});

function renderAllAdmin() {
  renderKPIs();
  renderTimeline();
  renderAdminBookings();
  renderAdminClients();
  renderAdminRooms();
}

function renderKPIs() {
  const bookings = BookingService.getBookings();
  const guests = AuthService.getUsers().filter(u => u.role === 'guest');
  const confirmed = bookings.filter(b => b.status === 'confirmed');
  const revenue = confirmed.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  document.getElementById('kpiRevenue').textContent = `$${revenue.toLocaleString()}`;
  document.getElementById('kpiBookings').textContent = confirmed.length;
  document.getElementById('kpiClients').textContent = guests.length;
  document.getElementById('kpiRooms').textContent = ROOMS.length;
}

function renderTimeline() {
  const thead = document.getElementById('timelineHead');
  const tbody = document.getElementById('timelineBody');
  const dates = [];
  for (let d = 1; d <= 14; d++) {
    dates.push(`2027-01-${String(d).padStart(2, '0')}`);
  }

  thead.innerHTML = `<tr><th class="room-col">Room</th>${dates.map(dt => `<th>${dt.slice(5)}</th>`).join('')}</tr>`;
  tbody.innerHTML = ROOMS.map(r => `
    <tr>
      <td class="room-col">${r.name}</td>
      ${dates.map(dt => {
        const booked = isDateBooked(r.id, dt);
        return `<td class="${booked ? 'tl-cell-booked' : 'tl-cell-free'}" title="${r.name} on ${dt}: ${booked ? 'Booked' : 'Open'}">${booked ? 'B' : '·'}</td>`;
      }).join('')}
    </tr>
  `).join('');
}

function renderAdminBookings() {
  const query = document.getElementById('adminSearch').value.trim().toLowerCase();
  const statusFilter = document.getElementById('adminStatusFilter').value;
  const rows = BookingService.getBookings().filter(b => {
    const matchText = b.id.toLowerCase().includes(query) || b.userName.toLowerCase().includes(query) || b.roomName.toLowerCase().includes(query);
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchText && matchStatus;
  });

  const tbody = document.getElementById('adminBookingsBody');
  tbody.innerHTML = rows.length ? rows.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.userName}<br><small style="color:var(--text-muted)">${b.userEmail}</small></td>
      <td>${b.roomName}</td>
      <td>${b.checkInDate} (${b.checkInTime}) → ${b.checkOutDate} (${b.checkOutTime})</td>
      <td>$${b.totalPrice}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
      <td>${b.status === 'confirmed'
        ? `<button class="btn btn-danger btn-sm" onclick="adminCancel('${b.id}')">Cancel</button>`
        : '—'}</td>
    </tr>
  `).join('') : '<tr><td colspan="7" style="text-align:center; padding:1.5rem;">No matching bookings.</td></tr>';
}

function adminCancel(id) {
  if (!confirm(`Confirm cancellation for booking ${id}?`)) return;
  BookingService.cancelBooking(id);
  renderAllAdmin();
}

function renderAdminClients() {
  const guests = AuthService.getUsers().filter(u => u.role === 'guest');
  const bookings = BookingService.getBookings();
  document.getElementById('adminClientsBody').innerHTML = guests.map(u => `
    <tr>
      <td>${u.id}</td>
      <td><strong>${u.name}</strong></td>
      <td>${u.email}</td>
      <td>${u.phone || '—'}</td>
      <td>${u.createdAt}</td>
      <td>${bookings.filter(b => b.userEmail.toLowerCase() === u.email.toLowerCase()).length}</td>
    </tr>
  `).join('');
}

function renderAdminRooms() {
  const bookings = BookingService.getBookings();
  document.getElementById('adminRoomsBody').innerHTML = ROOMS.map(r => `
    <tr>
      <td>${r.id}</td>
      <td><strong>${r.name}</strong></td>
      <td>${r.category}</td>
      <td>$${r.price} / night</td>
      <td>${r.guests}</td>
      <td>${bookings.filter(b => b.roomId === r.id && b.status === 'confirmed').length} active</td>
    </tr>
  `).join('');
}
