/**
 * Aurelia Haven Concierge Chatbot
 * Floating assistant widget with live room/booking awareness.
 */
(function () {
  const SESSION_KEY = 'aurelia_chatbot_history_v1';
  const OPEN_KEY = 'aurelia_chatbot_open_v1';

  const QUICK_CHIPS = [
    { label: 'Room rates & suites', query: 'What rooms and rates do you have?' },
    { label: 'Turnover & check-in', query: 'What is your check-in and turnover policy?' },
    { label: 'My bookings', query: 'How do I view my bookings?' },
    { label: 'Virtual tours', query: 'Do you have virtual room tours?' }
  ];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBotHtml(text) {
    // Allow simple [label](href) links while escaping everything else
    const escaped = escapeHtml(text);
    return escaped.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replace(/\n/g, '<br>');
  }

  function readRooms() {
    try {
      const raw = localStorage.getItem('aurelia_rooms');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function readBookings() {
    try {
      const raw = localStorage.getItem('aurelia_bookings');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function readCurrentUser() {
    try {
      const raw = localStorage.getItem('aurelia_current_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function generateReply(input) {
    const q = input.toLowerCase().trim();

    if (/^(hi|hello|hey|good\s*(morning|afternoon|evening))/.test(q)) {
      return 'Welcome to Aurelia Haven! I can help with room rates, availability calendars, virtual tours, or your bookings. What would you like to know?';
    }

    if (q.includes('room') || q.includes('suite') || q.includes('rate') || q.includes('price') || q.includes('cost')) {
      const rooms = readRooms();
      if (rooms.length > 0) {
        const summary = rooms
          .slice(0, 4)
          .map((r) => `• ${r.name} — $${r.pricePerNight || r.price || '—'}/night`)
          .join('\n');
        return `Here are our current suites:\n${summary}\n\nExplore photos, angles, and availability on our [Rooms & Suites](rooms.html) page.`;
      }
      return 'We offer boutique suites including Garden Courtyard Suite, Azure Horizon Deluxe, Royal Timber Villa, and Velvet Penthouse. Visit [Rooms & Suites](rooms.html) to view rates and availability.';
    }

    if (q.includes('book') || q.includes('reservation') || q.includes('my stay')) {
      const user = readCurrentUser();
      const bookings = readBookings();
      if (user) {
        const mine = bookings.filter((b) => b.userEmail === user.email || b.guestEmail === user.email);
        return `You are signed in as ${user.name || user.email} with ${mine.length} booking(s) on file. Manage or review them on [My Bookings](bookings.html), or reserve a new stay on [Rooms & Suites](rooms.html).`;
      }
      return 'You can view or manage reservations on [My Bookings](bookings.html), or [Sign In](login.html) to access your guest portal.';
    }

    if (q.includes('check-in') || q.includes('check in') || q.includes('checkout') || q.includes('turnover') || q.includes('buffer') || q.includes('policy')) {
      return 'Aurelia Haven maintains a 3-hour turnover buffer between stays so every suite is thoroughly refreshed. Open nights appear in green and booked ranges in red on our [Rooms & Suites](rooms.html) calendar.';
    }

    if (q.includes('tour') || q.includes('video') || q.includes('photo') || q.includes('angle')) {
      return 'Every suite includes an interactive angle-switcher (bedroom, bath, and view) plus video clips with full-screen zoom. Try it on [Rooms & Suites](rooms.html).';
    }

    if (q.includes('admin') || q.includes('timeline') || q.includes('export') || q.includes('csv')) {
      return 'Staff can track rooms on a 14-day Gantt timeline and export CSV reports from the [Admin Portal](admin.html).';
    }

    if (q.includes('thank')) {
      return 'My pleasure! Let me know if there is anything else I can assist you with for your stay.';
    }

    return 'I can help you with:\n• Suite rates & availability ([Rooms & Suites](rooms.html))\n• Reservations ([My Bookings](bookings.html))\n• 3-hour turnover & check-in policy\n• Guest sign-in ([Login](login.html))\n\nTry asking about any of these!';
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    return [
      {
        sender: 'bot',
        text: 'Hello! I am the Aurelia Haven Concierge. Ask me about our suites, rates, availability, or your bookings.'
      }
    ];
  }

  function saveHistory(history) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(history.slice(-30)));
    } catch {
      // ignore storage errors
    }
  }

  function initChatbot() {
    if (document.getElementById('cbLauncher')) return;

    const launcher = document.createElement('button');
    launcher.type = 'button';
    launcher.id = 'cbLauncher';
    launcher.className = 'cb-launcher';
    launcher.setAttribute('aria-label', 'Open Aurelia Concierge chat');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML = '<span class="cb-launcher-icon" aria-hidden="true">💬</span><span>Concierge</span>';

    const panel = document.createElement('section');
    panel.id = 'cbPanel';
    panel.className = 'cb-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Aurelia Haven Concierge');
    panel.setAttribute('aria-hidden', 'true');

    panel.innerHTML = `
      <div class="cb-header">
        <div class="cb-header-info">
          <div class="cb-avatar" aria-hidden="true">A</div>
          <div>
            <h2 class="cb-title">Aurelia Concierge</h2>
            <div class="cb-status"><span class="cb-status-dot" aria-hidden="true"></span><span>Online</span></div>
          </div>
        </div>
        <div class="cb-header-actions">
          <button type="button" class="cb-icon-btn" id="cbClearBtn" aria-label="Clear chat" title="Clear chat">↺</button>
          <button type="button" class="cb-icon-btn" id="cbCloseBtn" aria-label="Close chat" title="Close chat">✕</button>
        </div>
      </div>
      <div class="cb-messages" id="cbMessages" aria-live="polite"></div>
      <div class="cb-chips" id="cbChips"></div>
      <form class="cb-form" id="cbForm">
        <input type="text" class="cb-input" id="cbInput" placeholder="Ask about rooms, rates, bookings..." aria-label="Chat message" autocomplete="off" />
        <button type="submit" class="cb-send">Send</button>
      </form>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const messagesEl = document.getElementById('cbMessages');
    const chipsEl = document.getElementById('cbChips');
    const formEl = document.getElementById('cbForm');
    const inputEl = document.getElementById('cbInput');
    const closeBtn = document.getElementById('cbCloseBtn');
    const clearBtn = document.getElementById('cbClearBtn');

    let history = loadHistory();

    function renderMessages() {
      messagesEl.innerHTML = '';
      history.forEach((msg) => {
        const div = document.createElement('div');
        div.className = `cb-msg ${msg.sender === 'user' ? 'cb-msg-user' : 'cb-msg-bot'}`;
        div.innerHTML = msg.sender === 'user' ? escapeHtml(msg.text) : formatBotHtml(msg.text);
        messagesEl.appendChild(div);
      });
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function sendMessage(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      history.push({ sender: 'user', text: trimmed });
      const reply = generateReply(trimmed);
      history.push({ sender: 'bot', text: reply });
      saveHistory(history);
      renderMessages();
    }

    function setOpen(isOpen) {
      panel.classList.toggle('cb-open', isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
      launcher.setAttribute('aria-expanded', String(isOpen));
      try {
        sessionStorage.setItem(OPEN_KEY, isOpen ? '1' : '0');
      } catch {
        // ignore
      }
      if (isOpen) {
        inputEl.focus();
      }
    }

    QUICK_CHIPS.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cb-chip';
      btn.textContent = chip.label;
      btn.addEventListener('click', () => sendMessage(chip.query));
      chipsEl.appendChild(btn);
    });

    launcher.addEventListener('click', () => {
      const isOpen = panel.classList.contains('cb-open');
      setOpen(!isOpen);
    });

    closeBtn.addEventListener('click', () => setOpen(false));

    clearBtn.addEventListener('click', () => {
      history = [
        {
          sender: 'bot',
          text: 'Chat cleared. How can I help you with your stay at Aurelia Haven?'
        }
      ];
      saveHistory(history);
      renderMessages();
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value;
      if (!val.trim()) return;
      inputEl.value = '';
      sendMessage(val);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('cb-open')) {
        setOpen(false);
        launcher.focus();
      }
    });

    renderMessages();

    try {
      if (sessionStorage.getItem(OPEN_KEY) === '1') {
        setOpen(true);
      }
    } catch {
      // ignore
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
