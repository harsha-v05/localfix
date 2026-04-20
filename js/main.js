/* ============================================
   LocalFix — Main JavaScript
   Web Technology Project | Bengaluru
   ============================================ */

/* ============================================
   1. PAGE NAVIGATION
   ============================================ */

// All page IDs used in the site
const PAGES = ['home', 'services', 'profile', 'book', 'auth'];

/**
 * Switch to a specific page by ID.
 * Hides all others and updates active nav link.
 * @param {string} pageId - The ID of the page to show
 */
function goPage(pageId) {
  PAGES.forEach(id => {
    const pageEl = document.getElementById('page-' + id);
    const navEl  = document.getElementById('nav-' + id);

    if (pageEl) pageEl.classList.toggle('active', id === pageId);
    if (navEl)  navEl.classList.toggle('active',  id === pageId);
  });

  // Scroll to top on page change
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   2. SERVICES PAGE — SEARCH & FILTER
   ============================================ */

// Mock provider data (replace with backend/API data later)
const providers = [
  { id: 1, name: 'Rajan Kumar',       initials: 'RK', avatarBg: '#1D9E75', avatarFg: '#fff',    role: 'Plumber',      exp: '8 yrs',  area: 'Davangere City', rating: 4.9, reviews: 132, rate: 350, available: true  },
  { id: 2, name: 'Suresh Electricals',initials: 'SE', avatarBg: '#f5a623', avatarFg: '#0f1c14', role: 'Electrician',  exp: '12 yrs', area: 'Harihara',  rating: 4.8, reviews: 210, rate: 400, available: true  },
  { id: 3, name: 'Mahesh Auto Works', initials: 'MA', avatarBg: '#378ADD', avatarFg: '#fff',    role: 'Mechanic',     exp: '15 yrs', area: 'Vidyanagar',   rating: 4.5, reviews: 98,  rate: 500, available: false },
  { id: 4, name: 'Sri Ganesh Carpentry',initials:'SG',avatarBg: '#993556', avatarFg: '#fff',    role: 'Carpenter',    exp: '20 yrs', area: 'MCC B block',   rating: 4.9, reviews: 88,  rate: 450, available: true  },
  { id: 5, name: 'Colour Art Painters',initials: 'CP',avatarBg: '#D85A30', avatarFg: '#fff',    role: 'Painter',      exp: '10 yrs', area: 'Nittuvalli',       rating: 4.8, reviews: 55,  rate: 300, available: true  },
  { id: 6, name: 'CleanPro Services',  initials: 'CS',avatarBg: '#5DCAA5', avatarFg: '#0f1c14',role: 'Cleaner',      exp: '4 yrs',  area: 'Shamnur',   rating: 4.6, reviews: 201, rate: 250, available: true  },
  { id: 7, name: 'Anand Wiring',       initials: 'AW',avatarBg: '#7F77DD', avatarFg: '#fff',    role: 'Electrician',  exp: '9 yrs',  area: 'Saraswathi nagar',     rating: 4.6, reviews: 156, rate: 380, available: true  },
  { id: 8, name: 'Mohan Motors',       initials: 'MM',avatarBg: '#BA7517', avatarFg: '#fff',    role: 'Mechanic',     exp: '18 yrs', area: 'Vinobanagar',    rating: 4.7, reviews: 119, rate: 550, available: true  },
];

let activeCategory = 'All';
let searchQuery    = '';

/**
 * Filter providers by category and search text,
 * then re-render the card grid.
 */
function renderProviders() {
  const grid = document.getElementById('provider-grid');
  if (!grid) return;

  const filtered = providers.filter(p => {
    const matchCat    = activeCategory === 'All' || p.role === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
                        p.area.toLowerCase().includes(searchQuery) ||
                        p.role.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;color:var(--muted)">
        <p style="font-size:2rem;margin-bottom:.5rem">&#128269;</p>
        <p>No providers found. Try a different search or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => buildProviderCard(p)).join('');
}

/**
 * Build HTML for a single provider card.
 * @param {object} p - Provider data object
 * @returns {string} HTML string
 */
function buildProviderCard(p) {
  const stars     = renderStars(p.rating);
  const availTag  = p.available
    ? `<span class="badge-avail"><span class="dot dot-green"></span>Available now</span>`
    : `<span class="badge-avail"><span class="dot dot-red"></span>Busy today</span>`;

  return `
    <div class="provider-card" onclick="openProfile(${p.id})">
      <div class="card-top">
        <div class="avatar" style="background:${p.avatarBg};color:${p.avatarFg}">${p.initials}</div>
        <div>
          <div class="card-name">${p.name}</div>
          <div class="card-role">${p.role} &middot; ${p.exp} exp.</div>
        </div>
      </div>
      <div class="card-body">
        <div class="card-row">
          <span class="stars">${stars}</span>
          <span style="font-size:12px;color:var(--muted)">${p.rating} (${p.reviews} reviews)</span>
        </div>
        <div class="card-row">
          <span class="label">Area</span><span>${p.area}</span>
        </div>
        <div class="card-row">
          <span class="label">Rate</span>
          <span style="font-weight:500">&#8377;${p.rate}/hr</span>
        </div>
        <div class="card-row">${availTag}<span class="tag tag-green">Verified</span></div>
      </div>
      <div class="card-footer">
        <button class="btn btn-primary" onclick="event.stopPropagation(); openBooking(${p.id})">
          &#128197; Book
        </button>
        <button class="btn btn-outline" onclick="event.stopPropagation(); callProvider('${p.name}')">
          &#9990; Call
        </button>
      </div>
    </div>`;
}

/**
 * Generate star HTML from a numeric rating.
 * @param {number} rating - e.g. 4.7
 * @returns {string} Star HTML string
 */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const empty = 5 - Math.ceil(rating);
  return '&#9733;'.repeat(full) + '&#9734;'.repeat(empty);
}

/**
 * Set active filter category and re-render.
 * @param {string} cat - Category name or 'All'
 * @param {HTMLElement} btn - The clicked button element
 */
function setCategory(cat, btn) {
  activeCategory = cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProviders();
}

/**
 * Open a provider's profile page.
 * @param {number} id - Provider ID
 */
function openProfile(id) {
  const p = providers.find(pr => pr.id === id);
  if (p) {
    populateProfile(p);
    goPage('profile');
  }
}

/**
 * Fill the profile page with provider data.
 * @param {object} p - Provider data object
 */
function populateProfile(p) {
  setEl('prof-initials',   p.initials);
  setEl('prof-name',       p.name);
  setEl('prof-role',       `&#9889; ${p.role}`);
  setEl('prof-area',       `&#128205; ${p.area}, Davangere`);
  setEl('prof-exp',        `&#9203; ${p.exp} experience`);
  setEl('prof-rating',     `&#9733; ${p.rating} (${p.reviews})`);
  setEl('prof-rate',       `&#8377;${p.rate}/hr`);
  setEl('prof-avail',      p.available ? '&#9679; Available now' : '&#9679; Busy today');
  setEl('prof-avail-badge',p.available
    ? '<span class="badge-avail"><span class="dot dot-green"></span>Available</span>'
    : '<span class="badge-avail"><span class="dot dot-red"></span>Busy today</span>');

  const avatar = document.getElementById('prof-avatar');
  if (avatar) {
    avatar.textContent    = p.initials;
    avatar.style.background = p.avatarBg;
    avatar.style.color      = p.avatarFg;
  }

  // Store current provider for booking button
  window._currentProvider = p;
}

/* ============================================
   3. BOOKING PAGE
   ============================================ */

// Selected service chips
let selectedServices = [];

/**
 * Open the booking form, optionally pre-loading a provider.
 * @param {number} [id] - Optional provider ID
 */
function openBooking(id) {
  if (id) {
    const p = providers.find(pr => pr.id === id);
    if (p) {
      window._currentProvider = p;
      const note = document.getElementById('booking-note');
      if (note) note.innerHTML =
        `&#9989; You're booking <strong>${p.name}</strong> &mdash; ${p.role} &mdash; &#8377;${p.rate}/hr`;
    }
  }
  goPage('book');
}

/**
 * Toggle a service chip selection.
 * @param {HTMLElement} el - The chip element
 */
function toggleChip(el) {
  el.classList.toggle('active');
  const service = el.textContent.trim();
  if (el.classList.contains('active')) {
    selectedServices.push(service);
  } else {
    selectedServices = selectedServices.filter(s => s !== service);
  }
}

/**
 * Handle booking form submission.
 */
function submitBooking() {
  const name    = document.getElementById('b-name')?.value.trim();
  const phone   = document.getElementById('b-phone')?.value.trim();
  const date    = document.getElementById('b-date')?.value;
  const address = document.getElementById('b-address')?.value.trim();

  // Basic validation
  if (!name || !phone || !date || !address) {
    showAlert('Please fill in all required fields.', 'error');
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) {
    showAlert('Please enter a valid 10-digit Indian mobile number.', 'error');
    return;
  }

  // Save booking to localStorage (for demo)
  const booking = {
    id:       Date.now(),
    provider: window._currentProvider?.name || 'Unknown',
    services: selectedServices,
    name, phone, date, address,
    status:   'Pending',
    created:  new Date().toLocaleDateString('en-IN'),
  };

  const bookings = JSON.parse(localStorage.getItem('lf_bookings') || '[]');
  bookings.push(booking);
  localStorage.setItem('lf_bookings', JSON.stringify(bookings));

  showAlert(`Booking confirmed! ${booking.provider} will contact you shortly.`, 'success');

  // Reset form after 2 seconds
  setTimeout(() => {
    document.getElementById('booking-form')?.reset();
    selectedServices = [];
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    goPage('home');
  }, 2000);
}

/* ============================================
   4. AUTH PAGE
   ============================================ */

let authMode = 'login'; // 'login' | 'register'

/**
 * Switch between login and register tabs.
 * @param {string} mode - 'login' or 'register'
 */
function switchAuth(mode) {
  authMode = mode;
  const isReg = mode === 'register';

  // Tab active states
  document.getElementById('tab-login')?.classList.toggle('active', !isReg);
  document.getElementById('tab-register')?.classList.toggle('active', isReg);

  // Dynamic text
  setEl('auth-title', isReg ? 'Create account'               : 'Welcome back');
  setEl('auth-sub',   isReg ? 'Join LocalFix — it\'s free'   : 'Login to manage your bookings');
  setEl('auth-btn',   isReg ? 'Create my account'            : 'Login to LocalFix');
  setHTML('auth-switch', isReg
    ? 'Already have an account? <span onclick="switchAuth(\'login\')">Login here</span>'
    : 'Don\'t have an account? <span onclick="switchAuth(\'register\')">Register free</span>');

  // Show/hide register-only fields
  const regFields = document.getElementById('reg-fields');
  const confField = document.getElementById('confirm-field');
  const forgot    = document.getElementById('forgot-link');

  if (regFields) regFields.style.display = isReg ? 'block' : 'none';
  if (confField) confField.style.display = isReg ? 'block' : 'none';
  if (forgot)    forgot.style.display    = isReg ? 'none'  : 'block';
}

/**
 * Handle auth form submission (login or register).
 */
function submitAuth() {
  const email    = document.getElementById('a-email')?.value.trim();
  const password = document.getElementById('a-password')?.value;

  if (!email || !password) {
    showAlert('Please enter your email and password.', 'error');
    return;
  }

  if (authMode === 'register') {
    const confirm = document.getElementById('a-confirm')?.value;
    if (password !== confirm) {
      showAlert('Passwords do not match.', 'error');
      return;
    }
    const firstName = document.getElementById('a-fname')?.value.trim();
    const lastName  = document.getElementById('a-lname')?.value.trim();
    if (!firstName || !lastName) {
      showAlert('Please enter your full name.', 'error');
      return;
    }

    // Save user (demo only — never store passwords like this in production!)
    localStorage.setItem('lf_user', JSON.stringify({ firstName, lastName, email }));
    showAlert(`Welcome, ${firstName}! Your account has been created.`, 'success');
  } else {
    const saved = JSON.parse(localStorage.getItem('lf_user') || '{}');
    if (saved.email === email) {
      showAlert(`Welcome back, ${saved.firstName}!`, 'success');
    } else {
      showAlert('Login successful! (demo mode)', 'success');
    }
  }

  setTimeout(() => goPage('home'), 1500);
}

/* ============================================
   5. CALL PROVIDER
   ============================================ */

/**
 * Simulate calling a provider (opens tel: link on mobile).
 * @param {string} name - Provider name
 */
function callProvider(name) {
  const confirmed = confirm(`Call ${name}?\n\nThis would dial their number on a real device.`);
  if (confirmed) {
    // In production, replace with actual phone number lookup
    showAlert(`Connecting you to ${name}...`, 'success');
  }
}

/* ============================================
   6. UTILITY FUNCTIONS
   ============================================ */

/**
 * Set text content of an element by ID.
 */
function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

/**
 * Set innerHTML of an element by ID.
 */
function setHTML(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

/**
 * Show a toast/alert notification.
 * @param {string} msg   - Message to display
 * @param {string} type  - 'success' | 'error' | 'info'
 */
function showAlert(msg, type = 'info') {
  // Remove existing alert
  document.getElementById('lf-toast')?.remove();

  const colors = {
    success: { bg: '#f0faf6', border: '#1D9E75', color: '#0f5e43' },
    error:   { bg: '#fce8e8', border: '#e24b4a', color: '#991b1b' },
    info:    { bg: '#e6f1fb', border: '#378ADD', color: '#0c447c' },
  };
  const c = colors[type] || colors.info;

  const toast = document.createElement('div');
  toast.id = 'lf-toast';
  toast.style.cssText = `
    position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
    background:${c.bg}; border:1.5px solid ${c.border}; color:${c.color};
    padding:12px 20px; border-radius:10px; font-size:14px; font-weight:500;
    z-index:9999; max-width:360px; text-align:center;
    box-shadow:0 4px 20px rgba(0,0,0,0.1);
    animation:fadeIn .25s ease;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);

  // Auto-dismiss after 3s
  setTimeout(() => toast.remove(), 3000);
}

/* ============================================
   7. INIT ON DOM READY
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Render providers list on page load
  renderProviders();

  // Wire up search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProviders();
    });
  }

  // Start on home page
  goPage('home');
});
