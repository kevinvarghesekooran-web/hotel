/* =========================================================
   Aurelia Haven v2 - Repository Layer & Seed Data
   ========================================================= */
const STORAGE_KEYS = {
  users: 'aurelia_users',
  bookings: 'aurelia_bookings',
  currentUser: 'aurelia_current_user',
  pendingRoom: 'aurelia_pending_room',
  theme: 'aurelia_theme'
};

const TAX_RATE = 0.12; // 12% hospitality GST/tax
const TURNOVER_BUFFER_HOURS = 3; // 3-hour cleaning buffer between bookings

const ADDONS = [
  { id: 'breakfast', label: 'Artisanal Breakfast Buffet', price: 25, perNight: true },
  { id: 'airport', label: 'Private Airport Pickup', price: 40, perNight: false },
  { id: 'late_checkout', label: 'Late Check-out (until 4:00 PM)', price: 30, perNight: false },
  { id: 'spa', label: 'Welcome Couple Spa Credit', price: 55, perNight: false }
];

const ROOMS = [
  {
    id: 'RM-101',
    name: 'Garden Courtyard Suite',
    category: 'Suite',
    price: 185,
    guests: 2,
    size: '48 m²',
    orientation: 'East-facing Jasmine Courtyard',
    floorPlan: 'Ground Floor • Entry → King Canopy Bedroom → Private Patio → Deep Soaking Bath',
    description: 'A serene ground-floor suite opening directly onto our fragrant jasmine courtyard with a soaking tub and king canopy bed.',
    amenities: ['King Bed', 'Private Patio', 'Deep Soaking Tub', 'Free Wi-Fi'],
    videoUrl: '', // Add real .mp4/.webm URL here to override animated preview
    angles: [
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Bath', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80' },
      { label: 'View', url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'RM-102',
    name: 'Azure Horizon Deluxe',
    category: 'Deluxe',
    price: 220,
    guests: 2,
    size: '54 m²',
    orientation: 'West-facing Sunset Balcony',
    floorPlan: 'Level 2 • Foyer → Espresso Lounge → Queen Suite → Sunset Balcony',
    description: 'Sun-drenched upper-level sanctuary featuring floor-to-ceiling windows, coastal-inspired textiles, and a private sunset balcony.',
    amenities: ['Queen Bed', 'Sunset Balcony', 'Rain Shower', 'Espresso Bar'],
    videoUrl: '',
    angles: [
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Lounge', url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80' },
      { label: 'View', url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'RM-201',
    name: 'Royal Timber Villa',
    category: 'Villa',
    price: 390,
    guests: 4,
    size: '96 m²',
    orientation: 'Private Pine Grove',
    floorPlan: 'Standalone Villa • Fireplace Lounge → 2 King Suites → Dining Terrace → Plunge Pool',
    description: 'Standalone handcrafted villa tucked among tall pines with a private heated plunge pool, fireplace lounge, and dining terrace.',
    amenities: ['2 King Beds', 'Plunge Pool', 'Stone Fireplace', 'Private Dining'],
    videoUrl: '',
    angles: [
      { label: 'Living', url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Pool View', url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'RM-202',
    name: 'Velvet Evening Penthouse',
    category: 'Penthouse',
    price: 540,
    guests: 4,
    size: '130 m²',
    orientation: '360° Panoramic Skyline',
    floorPlan: 'Top Floor • Grand Lounge → Chef Kitchen → Master Suite → Rooftop Jacuzzi Terrace',
    description: 'Our crown jewel atop Aurelia Haven with panoramic skyline views, private jacuzzi terrace, grand piano corner, and chef kitchen.',
    amenities: ['Master Suite', 'Rooftop Jacuzzi', 'Panoramic View', 'Chef Kitchen'],
    videoUrl: '',
    angles: [
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Bath', url: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Skyline View', url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'RM-103',
    name: 'Warm Linen Studio',
    category: 'Deluxe',
    price: 150,
    guests: 2,
    size: '38 m²',
    orientation: 'North-facing Quiet Garden',
    floorPlan: 'Level 1 • Tea Bar → Oak Work Desk → Queen Platform Bed → Walk-in Shower',
    description: 'Minimalist warmth wrapped in organic linens, oak accents, and calm morning light—crafted for solo retreats and couples.',
    amenities: ['Queen Bed', 'Work Desk', 'Organic Linens', 'Herbal Tea Bar'],
    videoUrl: '',
    angles: [
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Desk', url: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Bath', url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80' }
    ]
  },
  {
    id: 'RM-301',
    name: 'Lakeside Family Haven',
    category: 'Villa',
    price: 320,
    guests: 5,
    size: '84 m²',
    orientation: 'South Waterfront Deck',
    floorPlan: 'Waterfront • Breezy Veranda → Family Lounge → King Master → Twin Kids Room',
    description: 'Spacious waterfront retreat designed for families, with twin connecting bedrooms, a breezy veranda, and direct garden access.',
    amenities: ['1 King + 2 Twins', 'Lakeside Deck', 'Family Lounge', 'Mini Kitchen'],
    videoUrl: '',
    angles: [
      { label: 'Lounge', url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Bedroom', url: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&w=1000&q=80' },
      { label: 'Lake View', url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80' }
    ]
  }
];

function getSeedUsers() {
  return [
    { id: 'USR-ADMIN', name: 'Aurelia Admin', email: 'admin@aurelia.com', phone: '+91 98765 00001', password: 'admin123', role: 'admin', createdAt: '2026-01-10' },
    { id: 'USR-1001', name: 'Maya Nair', email: 'guest@aurelia.com', phone: '+91 98765 43210', password: 'guest123', role: 'guest', createdAt: '2026-11-15' },
    { id: 'USR-1002', name: 'Daniel Brooks', email: 'daniel@example.com', phone: '+91 91234 56780', password: 'password', role: 'guest', createdAt: '2026-12-01' }
  ];
}

function getSeedBookings() {
  return [
    {
      id: 'BK-9001', roomId: 'RM-101', roomName: 'Garden Courtyard Suite',
      userEmail: 'daniel@example.com', userName: 'Daniel Brooks',
      checkInDate: '2027-01-02', checkInTime: '14:00', checkOutDate: '2027-01-05', checkOutTime: '11:00',
      nights: 3, addons: [], subtotal: 555, tax: 67, totalPrice: 622, status: 'confirmed', createdAt: '2026-12-20'
    },
    {
      id: 'BK-9002', roomId: 'RM-201', roomName: 'Royal Timber Villa',
      userEmail: 'guest@aurelia.com', userName: 'Maya Nair',
      checkInDate: '2027-01-08', checkInTime: '15:00', checkOutDate: '2027-01-11', checkOutTime: '11:00',
      nights: 3, addons: ['Artisanal Breakfast Buffet'], subtotal: 1245, tax: 149, totalPrice: 1394, status: 'confirmed', createdAt: '2026-12-26'
    }
  ];
}

const AuthService = {
  getUsers: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]'),
  saveUsers: (u) => localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(u)),
  getCurrentUser: () => {
    const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
    return raw ? JSON.parse(raw) : null;
  },
  setCurrentUser: (u) => u
    ? localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(u))
    : localStorage.removeItem(STORAGE_KEYS.currentUser),
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    window.location.href = 'login.html';
  }
};

const BookingService = {
  getBookings: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.bookings) || '[]'),
  saveBookings: (b) => localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(b)),
  addBooking: (b) => {
    const all = BookingService.getBookings();
    all.unshift(b);
    BookingService.saveBookings(all);
  },
  cancelBooking: (id) => {
    const all = BookingService.getBookings();
    const target = all.find(x => x.id === id);
    if (target) target.status = 'cancelled';
    BookingService.saveBookings(all);
  }
};


function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.theme) || 'light';
}

function applySavedTheme() {
  document.documentElement.setAttribute('data-theme', getTheme());
}

function toggleTheme(activePage) {
  const next = getTheme() === 'light' ? 'dark' : 'light';
  localStorage.setItem(STORAGE_KEYS.theme, next);
  applySavedTheme();
  renderNavbar(activePage);
}

function initStorage() {
  applySavedTheme();
  if (!localStorage.getItem(STORAGE_KEYS.users)) AuthService.saveUsers(getSeedUsers());
  if (!localStorage.getItem(STORAGE_KEYS.bookings)) BookingService.saveBookings(getSeedBookings());
}

function resetDemoData() {
  AuthService.saveUsers(getSeedUsers());
  BookingService.saveBookings(getSeedBookings());
  localStorage.removeItem(STORAGE_KEYS.pendingRoom);
}

initStorage();

function renderNavbar(activePage) {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const user = AuthService.getCurrentUser();
  const nextLabel = getTheme() === 'light' ? 'Dark' : 'Light';
  let links = `
    <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
    <a href="rooms.html" class="${activePage === 'rooms' ? 'active' : ''}">Rooms</a>
  `;
  if (user) {
    links += user.role === 'admin'
      ? `<a href="admin.html" class="${activePage === 'admin' ? 'active' : ''}">Admin Dashboard</a>`
      : `<a href="bookings.html" class="${activePage === 'bookings' ? 'active' : ''}">My Bookings</a>`;
    links += `
      <span class="user-pill">${user.name} (${user.role})</span>
      <button class="btn btn-outline btn-sm" onclick="AuthService.logout()">Logout</button>
    `;
  } else {
    links += `<a href="login.html" class="btn btn-primary btn-sm">Sign In / Join</a>`;
  }
  links += `<button class="btn btn-outline btn-sm" onclick="toggleTheme('${activePage}')">${nextLabel}</button>`;
  nav.innerHTML = `<a href="index.html" class="brand">Aurelia <span>Haven</span></a><nav class="nav-links">${links}</nav>`;
}

function initScrollReveal() {
  const targets = document.querySelectorAll('main .card, main .room-card, main .page-header, main .filter-bar, main .table-wrap');
  if (!targets.length) return;
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  targets.forEach(el => {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });
}

window.initScrollReveal = initScrollReveal;
document.addEventListener('DOMContentLoaded', initScrollReveal);

function setButtonLoading(btn, isLoading, loadingText = 'Saving...') {
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.originalHtml) btn.dataset.originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
    btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${loadingText}</span>`;
  } else {
    btn.disabled = false;
    btn.removeAttribute('aria-busy');
    if (btn.dataset.originalHtml) {
      btn.innerHTML = btn.dataset.originalHtml;
      delete btn.dataset.originalHtml;
    }
  }
}

window.setButtonLoading = setButtonLoading;

function showToast(message, type = 'success', duration = 3000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.2s ease';
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

function renderEmptyState(container, { icon = '🛎️', title = 'Nothing here yet', message = 'There are no items to display.', actionLabel = 'Explore Rooms', actionHref = 'rooms.html' } = {}) {
  if (!container) return;
  container.innerHTML = `
    <div class="empty-state">
      <span class="empty-state-icon" aria-hidden="true">${icon}</span>
      <h3>${title}</h3>
      <p>${message}</p>
      ${actionLabel ? `<a href="${actionHref}" class="btn btn-primary">${actionLabel}</a>` : ''}
    </div>
  `;
}

function renderErrorState(container, { title = 'Something went wrong', message = 'We could not load this section. Please try again.', onRetry } = {}) {
  if (!container) return;
  container.innerHTML = `
    <div class="error-state" role="alert">
      <span class="error-state-icon" aria-hidden="true">⚠️</span>
      <h3>${title}</h3>
      <p>${message}</p>
      <button type="button" class="btn btn-outline retry-btn">Try Again</button>
    </div>
  `;
  const btn = container.querySelector('.retry-btn');
  if (btn && typeof onRetry === 'function') {
    btn.addEventListener('click', onRetry);
  }
}

window.showToast = showToast;
window.renderEmptyState = renderEmptyState;
window.renderErrorState = renderErrorState;

function confirmDelete(itemName, onConfirm) {
  if (window.confirm(`Are you sure you want to delete "${itemName}"? This action cannot be undone.`)) {
    if (typeof onConfirm === 'function') onConfirm();
  }
}

window.confirmDelete = confirmDelete;
