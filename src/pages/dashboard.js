import '../dashboard.css';
import { buildNavbar, showToast, AuthStore, randomInt, formatTime } from '../utils.js';

export function renderDashboardPage(navigate) {
  const user = AuthStore.getUser();
  if (!user || !AuthStore.isEyeVerified()) {
    showToast('Access denied. Please complete eye verification.', 'error');
    navigate(user ? 'eyelock' : 'login');
    return;
  }

  const now = new Date();
  const sessionStart = formatTime(now);

  const activities = [
    { icon: '✅', type: 'success', action: 'Eye authentication successful', time: 'Just now', method: 'IRIS + BLINK' },
    { icon: '🔐', type: 'success', action: 'Session initialized securely', time: '1 min ago', method: 'AES-256' },
    { icon: '👁', type: 'info', action: 'Biometric template updated', time: '2 days ago', method: 'IRIS SCAN' },
    { icon: '✅', type: 'success', action: 'Login from Windows Device', time: '3 days ago', method: 'EYE BLINK' },
    { icon: '⚠️', type: 'warning', action: 'Failed attempt blocked', time: '5 days ago', method: 'BLOCKED' },
    { icon: '✅', type: 'success', action: 'Account settings updated', time: '1 week ago', method: 'VERIFIED' },
  ];

  const app = document.getElementById('app');

  app.innerHTML = `
  <div class="dashboard-page page">
    ${buildNavbar('dashboard', user.name)}

    <main class="dashboard-main">

      <!-- Welcome Banner -->
      <div class="welcome-banner glass-card">
        <div class="welcome-text">
          <h2>Welcome Back, <span>${user.name}</span> 👋</h2>
          <p>Your identity has been verified via iris scan & eye blink detection. All systems secure.</p>
          <div style="display:flex;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap;">
            <span class="status-badge active"><span class="status-dot"></span>SESSION ACTIVE</span>
            <span style="font-size:13px;color:var(--text-muted)">Role: <strong style="color:var(--text-secondary)">${user.role || 'User'}</strong></span>
            <span style="font-size:13px;color:var(--text-muted)">Session started: <strong style="color:var(--text-secondary)">${sessionStart}</strong></span>
          </div>
        </div>
        <div class="welcome-eye-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <ellipse cx="12" cy="12" rx="10" ry="6"/>
            <circle cx="12" cy="12" r="3"/>
            <circle cx="12" cy="12" r="1" fill="currentColor"/>
          </svg>
          <div class="welcome-eye-badge-text">
            <div class="badge-label">Auth Method</div>
            <div class="badge-value">IRIS + BLINK</div>
          </div>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card cyan">
          <div class="stat-icon">👁</div>
          <div class="stat-value" id="stat-match">0%</div>
          <div class="stat-label">Iris Match Score</div>
          <div class="stat-change">↑ 0.3% from last scan</div>
        </div>
        <div class="stat-card green">
          <div class="stat-icon">🔒</div>
          <div class="stat-value" id="stat-logins">0</div>
          <div class="stat-label">Secure Logins</div>
          <div class="stat-change">↑ 2 this week</div>
        </div>
        <div class="stat-card purple">
          <div class="stat-icon">⚡</div>
          <div class="stat-value" id="stat-speed">0ms</div>
          <div class="stat-label">Auth Speed</div>
          <div class="stat-change">↓ 120ms faster</div>
        </div>
        <div class="stat-card yellow">
          <div class="stat-icon">🛡</div>
          <div class="stat-value" id="stat-threats">0</div>
          <div class="stat-label">Threats Blocked</div>
          <div class="stat-change">↑ All attempts detected</div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="content-grid">

        <!-- Activity Feed -->
        <div class="glass-card" style="padding:28px">
          <div class="section-title">Recent Activity</div>
          <div class="activity-list">
            ${activities.map(a => `
            <div class="activity-item">
              <div class="activity-icon-wrap ${a.type}">
                <span>${a.icon}</span>
              </div>
              <div class="activity-content">
                <div class="activity-action">${a.action}</div>
                <div class="activity-time">${a.time}</div>
              </div>
              <span class="activity-method">${a.method}</span>
            </div>`).join('')}
          </div>
        </div>

        <!-- Biometric Profile -->
        <div class="glass-card biometric-profile">
          <div class="section-title">Biometric Profile</div>

          <div class="profile-avatar">
            <div class="avatar-ring">👤</div>
            <div class="profile-info">
              <h3>${user.name}</h3>
              <p>${user.email || 'eyelock@secured.io'}</p>
            </div>
          </div>

          <div class="biometric-metrics">
            <div class="metric-row">
              <span class="metric-label">Iris Accuracy</span>
              <div class="metric-bar-wrap">
                <div class="metric-bar cyan" id="bar-iris" style="width:0%"></div>
              </div>
              <span class="metric-value" id="val-iris">0%</span>
            </div>
            <div class="metric-row">
              <span class="metric-label">Blink Liveness</span>
              <div class="metric-bar-wrap">
                <div class="metric-bar green" id="bar-blink" style="width:0%"></div>
              </div>
              <span class="metric-value" id="val-blink">0%</span>
            </div>
            <div class="metric-row">
              <span class="metric-label">Retina Depth</span>
              <div class="metric-bar-wrap">
                <div class="metric-bar purple" id="bar-retina" style="width:0%"></div>
              </div>
              <span class="metric-value" id="val-retina">0%</span>
            </div>
            <div class="metric-row">
              <span class="metric-label">Anti-Spoof Score</span>
              <div class="metric-bar-wrap">
                <div class="metric-bar cyan" id="bar-spoof" style="width:0%"></div>
              </div>
              <span class="metric-value" id="val-spoof">0%</span>
            </div>
          </div>

          <div style="margin-top:24px;padding:14px 16px;background:var(--bg-glass);border:1px solid var(--border-glass);border-radius:10px;">
            <p style="font-size:12px;color:var(--text-muted);margin-bottom:6px;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Biometric Hash</p>
            <p style="font-family:var(--font-display);font-size:11px;color:var(--cyan);letter-spacing:1px;word-break:break-all" id="bio-hash">
              COMPUTING...
            </p>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="glass-card" style="padding:28px">
        <div class="section-title">Quick Actions</div>
        <div class="quick-actions-grid">
          <button class="quick-action-btn" id="qa-rescan">
            <span class="action-icon">👁</span>Re-scan Eye
          </button>
          <button class="quick-action-btn" id="qa-settings">
            <span class="action-icon">⚙️</span>Bio Settings
          </button>
          <button class="quick-action-btn" id="qa-history">
            <span class="action-icon">📋</span>Auth History
          </button>
          <button class="quick-action-btn" id="qa-support">
            <span class="action-icon">🛡</span>Security Report
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="dashboard-footer">
        <div class="session-info">
          <span class="status-dot" style="background:var(--green);display:inline-block;width:8px;height:8px;border-radius:50%;animation:pulse 2s infinite;"></span>
          Secured via EyeLock Biometrics · Session ID: <strong style="color:var(--cyan);font-family:var(--font-display);font-size:12px">${generateSessionId()}</strong>
        </div>
        <button class="btn btn-danger" id="logout-btn">Sign Out</button>
      </div>

    </main>
  </div>`;

  // ===== ANIMATE STATS =====
  animateCounter('stat-match', 0, randomInt(97, 99), 1500, '%');
  animateCounter('stat-logins', 0, randomInt(42, 87), 1200, '');
  animateCounter('stat-speed', 0, randomInt(280, 420), 1000, 'ms');
  animateCounter('stat-threats', 0, randomInt(5, 19), 1000, '');

  // ===== ANIMATE BARS =====
  const metrics = [
    { bar: 'bar-iris', val: 'val-iris', value: randomInt(94, 99) },
    { bar: 'bar-blink', val: 'val-blink', value: randomInt(96, 99) },
    { bar: 'bar-retina', val: 'val-retina', value: randomInt(88, 96) },
    { bar: 'bar-spoof', val: 'val-spoof', value: randomInt(97, 100) },
  ];

  setTimeout(() => {
    metrics.forEach(m => {
      document.getElementById(m.bar).style.width = m.value + '%';
      animateCounter(m.val, 0, m.value, 1500, '%');
    });
  }, 400);

  // ===== BIO HASH =====
  setTimeout(() => {
    const hash = generateBioHash();
    const hashEl = document.getElementById('bio-hash');
    if (hashEl) hashEl.textContent = hash;
  }, 800);

  // ===== QUICK ACTIONS =====
  document.getElementById('qa-rescan').addEventListener('click', () => {
    AuthStore.setEyeVerified(false);
    navigate('eyelock');
  });
  document.getElementById('qa-settings').addEventListener('click', () => showToast('Biometric settings coming soon.', 'info'));
  document.getElementById('qa-history').addEventListener('click', () => showToast('Full auth history — 84 records found.', 'info'));
  document.getElementById('qa-support').addEventListener('click', () => showToast('Security score: 98/100 — Excellent!', 'success'));

  // ===== LOGOUT =====
  document.getElementById('logout-btn').addEventListener('click', () => {
    AuthStore.clear();
    showToast('Signed out successfully. Stay secure!', 'success');
    setTimeout(() => navigate('login'), 800);
  });
}

// ===== HELPERS =====
function animateCounter(id, from, to, duration, suffix) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(from + (to - from) * eased) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function generateSessionId() {
  return 'EL-' + Math.random().toString(36).substring(2, 8).toUpperCase() + '-' + Date.now().toString(36).toUpperCase().slice(-4);
}

function generateBioHash() {
  const chars = '0123456789ABCDEF';
  let hash = '';
  for (let i = 0; i < 48; i++) {
    if (i > 0 && i % 8 === 0) hash += ':';
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}
