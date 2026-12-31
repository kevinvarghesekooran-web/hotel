/* =========================================================
   Aurelia Haven v2 - Rooms Catalog & Booking Controller
   ========================================================= */
let selectedRoom = null;

function syncDateConstraints(inId, outId) {
  const today = getTodayISO();
  const inEl = document.getElementById(inId);
  const outEl = document.getElementById(outId);
  if (!inEl || !outEl) return;

  inEl.min = today;
  if (inEl.value && inEl.value < today) {
    inEl.value = today;
  }

  const minOut = inEl.value || today;
  outEl.min = minOut;
  if (outEl.value && outEl.value < minOut) {
    outEl.value = minOut;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('rooms');
  syncDateConstraints('filterCheckIn', 'filterCheckOut');
  syncDateConstraints('bookCheckIn', 'bookCheckOut');
  renderRooms();

  document.getElementById('filterCheckIn').addEventListener('change', () => syncDateConstraints('filterCheckIn', 'filterCheckOut'));
  document.getElementById('filterCheckOut').addEventListener('change', () => syncDateConstraints('filterCheckIn', 'filterCheckOut'));

  document.getElementById('applyFilterBtn').addEventListener('click', () => {
    syncDateConstraints('filterCheckIn', 'filterCheckOut');
    renderRooms();
  });
  document.getElementById('categoryFilter').addEventListener('change', renderRooms);
  document.getElementById('closeModalBtn').addEventListener('click', closeRoomModal);
  ['bookCheckIn', 'bookCheckOut', 'bookCheckInTime', 'bookCheckOutTime'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => {
      syncDateConstraints('bookCheckIn', 'bookCheckOut');
      updateBookingPreview();
    });
  });
  document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);

  // Resume pending room if user returned from login
  const params = new URLSearchParams(window.location.search);
  const autoRoom = params.get('room');
  if (autoRoom) {
    localStorage.removeItem(STORAGE_KEYS.pendingRoom);
    openRoomModal(autoRoom);
  }
});

function renderRooms() {
  const grid = document.getElementById('roomsGrid');
  const category = document.getElementById('categoryFilter').value;
  const fIn = document.getElementById('filterCheckIn').value;
  const fOut = document.getElementById('filterCheckOut').value;

  const filtered = ROOMS.filter(r => category === 'All' || r.category === category);
  grid.innerHTML = filtered.map(room => {
    let statusHtml = '<span class="status-pill status-available">Available</span>';
    if (fIn && fOut && fIn < fOut) {
      const res = checkBookingConflict(room.id, fIn, '14:00', fOut, '11:00');
      if (res.conflict) statusHtml = '<span class="status-pill status-booked">Unavailable</span>';
    }
    return `
      <article class="room-card">
        <div class="room-img-wrap">
          <img src="${room.angles[0].url}" alt="${room.name}" loading="lazy" />
          <span class="category-badge">${room.category}</span>
          <span class="price-badge">$${room.price} / night</span>
        </div>
        <div class="room-body">
          <h3>${room.name}</h3>
          <div class="room-meta">Up to ${room.guests} guests • ${room.size} • ${room.orientation}</div>
          <p class="room-desc">${room.description}</p>
          <div class="room-footer">
            ${statusHtml}
            <button class="btn btn-forest btn-sm" onclick="openRoomModal('${room.id}')">Tour & Book</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openRoomModal(roomId) {
  selectedRoom = ROOMS.find(r => r.id === roomId);
  if (!selectedRoom) return;

  document.getElementById('modalRoomName').textContent = selectedRoom.name;
  document.getElementById('modalRoomPrice').textContent = `$${selectedRoom.price} / night`;
  document.getElementById('modalRoomDesc').textContent = selectedRoom.description;
  document.getElementById('modalFloorPlan').innerHTML = `<strong>Floor Plan & Orientation:</strong> ${selectedRoom.orientation} — ${selectedRoom.floorPlan}`;
  document.getElementById('modalAmenities').innerHTML = selectedRoom.amenities.map(a => `<span class="user-pill" style="margin:0 5px 5px 0; display:inline-block;">${a}</span>`).join('');

  renderRoomTour(selectedRoom);
  renderAvailabilityCalendar(selectedRoom.id, 'modalCalendar');
  renderAddonsUI('addonsContainer', updateBookingPreview);

  const fIn = document.getElementById('filterCheckIn').value;
  const fOut = document.getElementById('filterCheckOut').value;
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const toIso = (d) => d.toISOString().split('T')[0];

  document.getElementById('bookCheckIn').value = fIn || toIso(today);
  document.getElementById('bookCheckOut').value = (fOut && fOut > (fIn || toIso(today))) ? fOut : toIso(tomorrow);
  syncDateConstraints('bookCheckIn', 'bookCheckOut');
  document.getElementById('bookingAlert').className = 'alert';

  updateBookingPreview();
  document.getElementById('roomModal').classList.add('open');
}

function closeRoomModal() {
  stopTourTimer();
  document.getElementById('roomModal').classList.remove('open');
}

function updateBookingPreview() {
  const inDate = document.getElementById('bookCheckIn').value;
  const outDate = document.getElementById('bookCheckOut').value;
  const inTime = document.getElementById('bookCheckInTime').value;
  const outTime = document.getElementById('bookCheckOutTime').value;
  const summary = document.getElementById('priceSummary');
  const alertBox = document.getElementById('bookingAlert');
  const submitBtn = document.getElementById('confirmBookingBtn');

  alertBox.className = 'alert';
  if (!inDate || !outDate) {
    summary.innerHTML = '<div>Select dates and optional add-ons to see itemized pricing.</div>';
    submitBtn.disabled = false;
    return;
  }

  const nights = calcNights(inDate, outDate);
  const check = checkBookingConflict(selectedRoom.id, inDate, inTime, outDate, outTime);

  if (check.conflict) {
    alertBox.textContent = check.reason;
    alertBox.className = 'alert show alert-error';
    submitBtn.disabled = true;
  } else {
    submitBtn.disabled = false;
  }

  if (nights <= 0) {
    summary.innerHTML = '<div style="color:var(--danger);">Select a check-out date after check-in.</div>';
    return;
  }

  const b = calculatePriceBreakdown(selectedRoom.price, nights, getSelectedAddonIds());
  summary.innerHTML = `
    <div class="price-row"><span>Room ($${selectedRoom.price} × ${nights} nights)</span><span>$${b.roomSubtotal}</span></div>
    <div class="price-row"><span>Add-ons</span><span>$${b.addonsTotal}</span></div>
    <div class="price-row"><span>Taxes & Fees (${Math.round(TAX_RATE * 100)}%)</span><span>$${b.tax}</span></div>
    <div class="total-row"><span>Total</span><span>$${b.totalPrice}</span></div>
  `;
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const user = AuthService.getCurrentUser();
  const alertBox = document.getElementById('bookingAlert');

  if (!user) {
    localStorage.setItem(STORAGE_KEYS.pendingRoom, selectedRoom.id);
    alertBox.innerHTML = 'Please sign in to confirm this booking. Redirecting to login (we will remember this room)...';
    alertBox.className = 'alert show alert-warn';
    setTimeout(() => { window.location.href = 'login.html'; }, 1200);
    return;
  }

  const inDate = document.getElementById('bookCheckIn').value;
  const outDate = document.getElementById('bookCheckOut').value;
  const inTime = document.getElementById('bookCheckInTime').value;
  const outTime = document.getElementById('bookCheckOutTime').value;
  const nights = calcNights(inDate, outDate);

  const check = checkBookingConflict(selectedRoom.id, inDate, inTime, outDate, outTime);
  if (check.conflict || nights <= 0) {
    alertBox.textContent = check.reason || 'Please select valid dates.';
    alertBox.className = 'alert show alert-error';
    return;
  }

  const breakdown = calculatePriceBreakdown(selectedRoom.price, nights, getSelectedAddonIds());
  const newBooking = {
    id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
    roomId: selectedRoom.id,
    roomName: selectedRoom.name,
    userEmail: user.email,
    userName: user.name,
    checkInDate: inDate, checkInTime: inTime,
    checkOutDate: outDate, checkOutTime: outTime,
    nights, addons: breakdown.selectedLabels,
    subtotal: breakdown.subtotal, tax: breakdown.tax, totalPrice: breakdown.totalPrice,
    status: 'confirmed', createdAt: new Date().toISOString().slice(0, 10)
  };

  BookingService.addBooking(newBooking);
  alertBox.textContent = `Confirmed (${newBooking.id})! Dates and cleaning buffer are now locked.`;
  alertBox.className = 'alert show alert-success';
  renderAvailabilityCalendar(selectedRoom.id, 'modalCalendar');
  renderRooms();
}
