/* =========================================================
   Aurelia Haven - Guest Reservations History
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('bookings');
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  renderMyBookings();
});

function renderMyBookings() {
  const user = getCurrentUser();
  const tbody = document.getElementById('myBookingsBody');
  const bookings = getBookings().filter(b => b.userEmail.toLowerCase() === user.email.toLowerCase());

  if (!bookings.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">You have no reservations yet. Visit the Rooms page to book your stay!</td></tr>';
    return;
  }

  tbody.innerHTML = bookings.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.roomName}</td>
      <td>${b.checkInDate} <small style="color:var(--text-muted)">(${b.checkInTime})</small></td>
      <td>${b.checkOutDate} <small style="color:var(--text-muted)">(${b.checkOutTime})</small></td>
      <td>$${b.totalPrice}</td>
      <td><span class="status-pill status-${b.status}">${b.status}</span></td>
      <td>
        ${b.status === 'confirmed'
          ? `<button class="btn btn-danger btn-sm" onclick="cancelBooking('${b.id}')">Cancel</button>`
          : '<span style="color:var(--text-muted); font-size:0.82rem;">—</span>'}
      </td>
    </tr>
  `).join('');
}

function cancelBooking(id) {
  const bookings = getBookings();
  const target = bookings.find(b => b.id === id);
  if (target) {
    target.status = 'cancelled';
    saveBookings(bookings);
    renderMyBookings();
  }
}
