// ===== TOAST NOTIFICATION SYSTEM =====
export function showToast(message, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ===== LOGO SVG =====
export const logoSVG = `
<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="22" cy="22" r="20" stroke="#00f5ff" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.5"/>
  <ellipse cx="22" cy="22" rx="18" ry="10" stroke="#00f5ff" stroke-width="1.5"/>
  <circle cx="22" cy="22" r="6" stroke="#00f5ff" stroke-width="1.5"/>
  <circle cx="22" cy="22" r="2.5" fill="#00f5ff"/>
  <circle cx="24" cy="20" r="1" fill="rgba(255,255,255,0.8)"/>
  <circle cx="20" cy="19" r="10" stroke="#7c3aed" stroke-width="0.5" opacity="0.3" stroke-dasharray="2 2"/>
</svg>`;

// ===== NAVBAR BUILDER =====
export function buildNavbar(activePage = 'login', userName = null) {
  return `
  <nav class="navbar">
    <div class="logo" id="nav-logo" style="cursor:pointer">
      <div class="logo-icon">${logoSVG}</div>
      <span class="logo-text">EYELOCK</span>
    </div>
    <div style="display:flex;align-items:center;gap:16px">
      ${userName
        ? `<span style="font-size:14px;color:var(--text-secondary)">Welcome, <strong style="color:var(--cyan)">${userName}</strong></span>`
        : `<span class="status-badge active"><span class="status-dot"></span>SECURE</span>`
      }
      ${activePage === 'login' ? '' : ''}
    </div>
  </nav>`;
}

// ===== AUTH STORE (sessionStorage) =====
export const AuthStore = {
  setUser(user) { sessionStorage.setItem('eyelock_user', JSON.stringify(user)); },
  getUser() {
    try { return JSON.parse(sessionStorage.getItem('eyelock_user')); }
    catch { return null; }
  },
  setEyeVerified(val) { sessionStorage.setItem('eyelock_eye_verified', val ? 'true' : 'false'); },
  isEyeVerified() { return sessionStorage.getItem('eyelock_eye_verified') === 'true'; },
  clear() { sessionStorage.removeItem('eyelock_user'); sessionStorage.removeItem('eyelock_eye_verified'); },
};

// ===== MOCK USER DATABASE =====
export const MOCK_USERS = [
  { email: 'john@eyelock.io', username: 'admin', password: 'demo123', name: 'John Carter', role: 'Admin', lastLogin: '2026-04-15' },
  { email: 'sarah@eyelock.io', username: 'sarah', password: 'eye2024', name: 'Sarah Mitchell', role: 'User', lastLogin: '2026-04-14' },
];

export async function authenticateUser(credential, password) {
  // Simulate delay to keep login experience realistic
  await new Promise(r => setTimeout(r, 400));
  const cred = credential.toLowerCase().trim();
  return MOCK_USERS.find(u => 
    (u.email.toLowerCase() === cred || u.username.toLowerCase() === cred) && u.password === password
  ) || null;
}

// ===== UTILS =====
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function formatTime(date = new Date()) {
  return date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
