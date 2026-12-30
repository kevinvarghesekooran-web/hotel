/* =========================================================
   Aurelia Haven - Shared Data, Storage & Utility Functions
   ========================================================= */

const STORAGE_KEYS = {
  users: 'aurelia_users',
  bookings: 'aurelia_bookings',
  currentUser: 'aurelia_current_user'
};

const ROOMS = [
  {
    id: 'RM-101',
    name: 'Garden Courtyard Suite',
    category: 'Suite',
    price: 185,
    guests: 2,
    size: '48 m²',
    description: 'A serene ground-floor suite opening directly onto our fragrant jasmine courtyard with a soaking tub and king canopy bed.',
    amenities: ['King Bed', 'Private Patio', 'Deep Soaking Tub', 'Free Wi-Fi', 'Breakfast Included'],
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'RM-102',
    name: 'Azure Horizon Deluxe',
    category: 'Deluxe',
    price: 220,
    guests: 2,
    size: '54 m²',
    description: 'Sun-drenched upper-level sanctuary featuring floor-to-ceiling windows, coastal-inspired textiles, and a private sunset balcony.',
    amenities: ['Queen Bed', 'Sunset Balcony', 'Rain Shower', 'Espresso Bar', 'Smart TV'],
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'RM-201',
    name: 'Royal Timber Villa',
    category: 'Villa',
    price: 390,
    guests: 4,
    size: '96 m²',
    description: 'Standalone handcrafted villa tucked among tall pines with a private heated plunge pool, fireplace lounge, and dining terrace.',
    amenities: ['2 King Beds', 'Plunge Pool', 'Stone Fireplace', 'Private Dining', 'Butler Service'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'RM-202',
    name: 'Velvet Evening Penthouse',
    category: 'Penthouse',
    price: 540,
    guests: 4,
    size: '130 m²',
    description: 'Our crown jewel atop Aurelia Haven with panoramic skyline views, private jacuzzi terrace, grand piano corner, and chef kitchen.',
    amenities: ['Master Suite', 'Rooftop Jacuzzi', 'Panoramic View', 'Chef Kitchen', 'VIP Lounge'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'RM-103',
    name: 'Warm Linen Studio',
    category: 'Deluxe',
    price: 150,
    guests: 2,
    size: '38 m²',
    description: 'Minimalist warmth wrapped in organic linens, oak accents, and calm morning light—crafted for solo retreats and couples.',
    amenities: ['Queen Bed', 'Work Desk', 'Organic Linens', 'Herbal Tea Bar', 'Free Wi-Fi'],
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'RM-301',
    name: 'Lakeside Family Haven',
    category: 'Villa',
    price: 320,
    guests: 5,
    size: '84 m²',
    description: 'Spacious waterfront retreat designed for families, with twin connecting bedrooms, a breezy veranda, and direct garden access.',
    amenities: ['1 King + 2 Twins', 'Lakeside Deck', 'Family Lounge', 'Mini Kitchen', 'Board Games'],
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80'
    ]
  }
];

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    const defaultUsers = [
      {
        id: 'USR-ADMIN',
        name: 'Aurelia Admin',
        email: 'admin@aurelia.com',
        phone: '+91 98765 00001',
        password: 'admin123',
        role: 'admin',
        createdAt: '2026-01-10'
      },
      {
        id: 'USR-1001',
        name: 'Maya Nair',
        email: 'guest@aurelia.com',
        phone: '+91 98765 43210',
        password: 'guest123',
        role: 'guest',
        createdAt: '2026-11-15'
      },
      {
        id: 'USR-1002',
        name: 'Daniel Brooks',
        email: 'daniel@example.com',
        phone: '+91 91234 56780',
        password: 'password',
        role: 'guest',
        createdAt: '2026-12-01'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem(STORAGE_KEYS.bookings)) {
    const defaultBookings = [
      {
        id: 'BK-9001',
        roomId: 'RM-101',
        roomName: 'Garden Courtyard Suite',
        userEmail: 'daniel@example.com',
        userName: 'Daniel Brooks',
        checkInDate: '2027-01-02',
        checkInTime: '14:00',
        checkOutDate: '2027-01-05',
        checkOutTime: '11:00',
        nights: 3,
        totalPrice: 555,
        status: 'confirmed',
        createdAt: '2026-12-20'
      },
      {
        id: 'BK-9002',
        roomId: 'RM-201',
        roomName: 'Royal Timber Villa',
        userEmail: 'guest@aurelia.com',
        userName: 'Maya Nair',
        checkInDate: '2027-01-10',
        checkInTime: '15:00',
        checkOutDate: '2027-01-13',
        checkOutTime: '11:00',
        nights: 3,
        totalPrice: 1170,
        status: 'confirmed',
        createdAt: '2026-12-26'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(defaultBookings));
  }
}

initStorage();

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function getBookings() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.bookings) || '[]');
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
}

function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
  return raw ? JSON.parse(raw) : null;
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  }
}

function logout() {
  setCurrentUser(null);
  window.location.href = 'login.html';
}

function hasDateConflict(roomId, checkIn, checkOut) {
  const bookings = getBookings();
  return bookings.some(b => {
    if (b.roomId !== roomId || b.status !== 'confirmed') return false;
    return checkIn < b.checkOutDate && checkOut > b.checkInDate;
  });
}

function calcNights(checkIn, checkOut) {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = (end - start) / (1000 * 60 * 60 * 24);
  return diff > 0 ? Math.round(diff) : 0;
}

function renderNavbar(activePage) {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const user = getCurrentUser();

  let links = `
    <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">Home</a>
    <a href="rooms.html" class="${activePage === 'rooms' ? 'active' : ''}">Rooms</a>
  `;

  if (user) {
    if (user.role === 'admin') {
      links += `<a href="admin.html" class="${activePage === 'admin' ? 'active' : ''}">Admin Dashboard</a>`;
    } else {
      links += `<a href="bookings.html" class="${activePage === 'bookings' ? 'active' : ''}">My Bookings</a>`;
    }
    links += `
      <span class="user-pill">${user.name} (${user.role})</span>
      <button class="btn btn-outline btn-sm" onclick="logout()">Logout</button>
    `;
  } else {
    links += `<a href="login.html" class="btn btn-primary btn-sm">Sign In / Join</a>`;
  }

  nav.innerHTML = `
    <a href="index.html" class="brand">Aurelia <span>Haven</span></a>
    <nav class="nav-links">${links}</nav>
  `;
}
