/* =========================================================
   Aurelia Haven - Rooms Menu, Video Tour & Booking Logic
   ========================================================= */

let selectedRoom = null;
let tourInterval = null;
let currentSlide = 0;
let isPlaying = true;

document.addEventListener('DOMContentLoaded', () => {
  renderNavbar('rooms');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextDay = new Date(today);
  nextDay.setDate(nextDay.getDate() + 3);

  const fmt = d => d.toISOString().slice(0, 10);

  document.getElementById('filterCheckIn').value = '';
  document.getElementById('filterCheckOut').value = '';
  document.getElementById('bookCheckIn').min = fmt(today);
  document.getElementById('bookCheckOut').min = fmt(tomorrow);

  renderRooms();

  document.getElementById('applyFilterBtn').addEventListener('click', renderRooms);
  document.getElementById('categoryFilter').addEventListener('change', renderRooms);
  document.getElementById('closeModalBtn').addEventListener('click', closeRoomModal);
  document.getElementById('toggleTourBtn').addEventListener('click', toggleTourPlay);

  ['bookCheckIn', 'bookCheckOut', 'bookCheckInTime', 'bookCheckOutTime'].forEach(id => {
    document.getElementById(id).addEventListener('change', updateBookingPreview);
  });

  document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
});

function renderRooms() {
  const grid = document.getElementById('roomsGrid');
  const category = document.getElementById('categoryFilter').value;
  const checkIn = document.getElementById('filterCheckIn').value;
  const checkOut = document.getElementById('filterCheckOut').value;

  const filtered = ROOMS.filter(r => category === 'All' || r.category === category);

  grid.innerHTML = filtered.map(room => {
    let statusHtml = '<span class="status-pill status-available">Available</span>';
    if (checkIn && checkOut && checkIn < checkOut) {
      if (hasDateConflict(room.id, checkIn, checkOut)) {
        statusHtml = '<span class="status-pill status-booked">Booked for selected dates</span>';
      }
    }

    return `
      <article class="room-card">
        <div class="room-img-wrap">
          <img src="${room.images[0]}" alt="${room.name}">
          <span class="category-badge">${room.category}</span>
          <span class="price-badge">$${room.price} / night</span>
        </div>
        <div class="room-body">
          <h3>${room.name}</h3>
          <div class="room-meta">Up to ${room.guests} guests • ${room.size}</div>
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
  document.getElementById('modalRoomDesc').textContent = selectedRoom.description;
  document.getElementById('modalRoomPrice').textContent = `$${selectedRoom.price} / night`;
  document.getElementById('modalAmenities').innerHTML = selectedRoom.amenities
    .map(a => `<span class="user-pill" style="margin:0 6px 6px 0; display:inline-block;">${a}</span>`)
    .join('');

  // Build cinematic slides
  const viewer = document.getElementById('tourSlides');
  viewer.innerHTML = selectedRoom.images
    .map((img, i) => `<img src="${img}" class="tour-slide ${i === 0 ? 'active' : ''}" alt="Room view ${i + 1}">`)
    .join('');

  currentSlide = 0;
  isPlaying = true;
  document.getElementById('toggleTourBtn').textContent = 'Pause Tour';
  startTourInterval();

  // Render already-booked dates
  renderBookedDatesList(selectedRoom.id);

  // Pre-fill dates from filter if valid
  const fIn = document.getElementById('filterCheckIn').value;
  const fOut = document.getElementById('filterCheckOut').value;
  document.getElementById('bookCheckIn').value = fIn || '';
  document.getElementById('bookCheckOut').value = fOut || '';
  document.getElementById('bookingAlert').className = 'alert';

  updateBookingPreview();
  document.getElementById('roomModal').classList.add('open');
}

function closeRoomModal() {
  document.getElementById('roomModal').classList.remove('open');
  if (tourInterval) clearInterval(tourInterval);
}

function startTourInterval() {
  if (tourInterval) clearInterval(tourInterval);
  tourInterval = setInterval(() => {
    const slides = document.querySelectorAll('#tourSlides .tour-slide');
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
    document.getElementById('tourLabel').textContent = `Virtual Tour • View ${currentSlide + 1} / ${slides.length}`;
  }, 3200);
}

function toggleTourPlay() {
  const btn = document.getElementById('toggleTourBtn');
  if (isPlaying) {
    clearInterval(tourInterval);
    isPlaying = false;
    btn.textContent = 'Play Tour';
  } else {
    isPlaying = true;
    btn.textContent = 'Pause Tour';
    startTourInterval();
  }
}

function renderBookedDatesList(roomId) {
  const container = document.getElementById('bookedDatesList');
  const roomBookings = getBookings().filter(b => b.roomId === roomId && b.status === 'confirmed');
  if (!roomBookings.length) {
    container.innerHTML = '<div style="font-size:0.84rem; color:var(--text-muted);">No upcoming reservations yet. All dates open!</div>';
    return;
  }
  container.innerHTML = roomBookings
    .map(b => `<div class="booked-date-item">Booked: ${b.checkInDate} (${b.checkInTime}) → ${b.checkOutDate} (${b.checkOutTime})</div>`)
    .join('');
}

function updateBookingPreview() {
  const checkIn = document.getElementById('bookCheckIn').value;
  const checkOut = document.getElementById('bookCheckOut').value;
  const summary = document.getElementById('priceSummary');
  const alertBox = document.getElementById('bookingAlert');
  const submitBtn = document.getElementById('confirmBookingBtn');

  alertBox.className = 'alert';

  if (!checkIn || !checkOut) {
    summary.innerHTML = '<div>Select check-in and check-out dates to see total pricing.</div>';
    submitBtn.disabled = false;
    return;
  }

  const nights = calcNights(checkIn, checkOut);
  if (nights <= 0) {
    summary.innerHTML = '<div style="color:var(--danger);">Check-out date must be after check-in date.</div>';
    submitBtn.disabled = true;
    return;
  }

  const conflict = hasDateConflict(selectedRoom.id, checkIn, checkOut);
  if (conflict) {
    alertBox.textContent = 'Sorry! Another guest has already booked this room for overlapping dates. Please choose different dates.';
    alertBox.className = 'alert show alert-error';
    submitBtn.disabled = true;
  } else {
    submitBtn.disabled = false;
  }

  const total = nights * selectedRoom.price;
  summary.innerHTML = `
    <div style="display:flex; justify-content:space-between;">
      <span>$${selectedRoom.price} × ${nights} night(s)</span>
      <span>$${total}</span>
    </div>
    <div class="total-row">
      <span>Total</span>
      <span>$${total}</span>
    </div>
  `;
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const user = getCurrentUser();
  const alertBox = document.getElementById('bookingAlert');

  if (!user) {
    alertBox.textContent = 'Please sign in first to confirm your reservation.';
    alertBox.className = 'alert show alert-error';
    setTimeout(() => { window.location.href = 'login.html'; }, 1200);
    return;
  }

  const checkIn = document.getElementById('bookCheckIn').value;
  const checkOut = document.getElementById('bookCheckOut').value;
  const checkInTime = document.getElementById('bookCheckInTime').value;
  const checkOutTime = document.getElementById('bookCheckOutTime').value;
  const nights = calcNights(checkIn, checkOut);

  if (nights <= 0) {
    alertBox.textContent = 'Please select valid dates.';
    alertBox.className = 'alert show alert-error';
    return;
  }

  if (hasDateConflict(selectedRoom.id, checkIn, checkOut)) {
    alertBox.textContent = 'This room is already booked on the selected dates.';
    alertBox.className = 'alert show alert-error';
    return;
  }

  const bookings = getBookings();
  const newBooking = {
    id: 'BK-' + Math.floor(1000 + Math.random() * 9000),
    roomId: selectedRoom.id,
    roomName: selectedRoom.name,
    userEmail: user.email,
    userName: user.name,
    checkInDate: checkIn,
    checkInTime,
    checkOutDate: checkOut,
    checkOutTime,
    nights,
    totalPrice: nights * selectedRoom.price,
    status: 'confirmed',
    createdAt: new Date().toISOString().slice(0, 10)
  };

  bookings.unshift(newBooking);
  saveBookings(bookings);

  alertBox.textContent = `Reservation ${newBooking.id} confirmed! These dates are now locked for other guests.`;
  alertBox.className = 'alert show alert-success';
  renderBookedDatesList(selectedRoom.id);
  renderRooms();
}
