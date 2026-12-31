/* =========================================================
   Aurelia Haven v2 - Guest Reservations Controller
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('bookings');
  if (!AuthService.getCurrentUser()) return window.location.href = 'login.html';
  renderMyBookings();
});

function renderMyBookings() {
  const user = AuthService.getCurrentUser();
  const tbody = document.getElementById('myBookingsBody');
  const bookings = BookingService.getBookings().filter(b => b.userEmail.toLowerCase() === user.email.toLowerCase());

  if (!bookings.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">No reservations yet.</td></tr>';
    return;
  }

  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.roomName}<br><small style="color:var(--text-muted)">${(b.addons || []).join(', ') || 'No add-ons'}</small></td>
      <td>${b.checkInDate} (${b.checkInTime})</td>
      <td>${b.checkOutDate} (${b.checkOutTime})</td>
      <td>$${b.totalPrice}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
      <td>${b.status === 'confirmed'
        ? `<button class="btn btn-danger btn-sm" onclick="guestCancel('${b.id}')">Cancel</button>`
        : '—'}</td>
    </tr>
  `).join('');
}

function guestCancel(id) {
  if (!confirm(`Cancel reservation ${id}? This will immediately free the dates for other guests.`)) return;
  BookingService.cancelBooking(id);
  renderMyBookings();
}
