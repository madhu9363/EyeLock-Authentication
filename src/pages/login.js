import './login.css';
import { showToast, AuthStore, authenticateUser } from '../utils.js';

export function renderLoginPage(navigate) {
  const app = document.getElementById('app');

  app.innerHTML = `
  <div class="login-page page">
    <nav class="login-navbar">
      <div class="nav-group left">
        <a href="#" class="nav-link red-border active-glow" id="nav-login">LOGIN</a>
        <a href="#" class="nav-link cyan-border" id="nav-signup">SIGN UP</a>
      </div>
      
      <div class="login-logo">EYE-LOCK</div>
      
      <div class="nav-group right">
        <!-- These could be different but keeping header consistent -->
        <a href="#" class="nav-link cyan-border" id="nav-about">ABOUT</a>
        <a href="#" class="nav-link red-border" id="nav-features">FEATURES</a>
      </div>
    </nav>

    <main class="login-container">
      <div class="login-card glass-card">
        <h2 class="card-title">WELCOME BACK</h2>
        
        <form id="login-form" class="auth-form">
          <div class="input-group">
            <label for="username">Username</label>
            <input type="text" id="username" placeholder=" " required />
            <div class="input-line"></div>
          </div>

          <div class="input-group">
            <label for="password">Password</label>
            <input type="password" id="password" placeholder=" " required />
            <div class="input-line"></div>
          </div>

          <button type="submit" class="btn-auth-submit" id="login-submit">LOGIN</button>
        </form>

        <p class="auth-footer">
          Don't have an account? <a href="#" id="link-signup">Sign Up</a>
        </p>
      </div>
    </main>
  </div>`;

  // Event listeners
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const usernameVal = document.getElementById('username').value.trim();
    const passwordVal = document.getElementById('password').value;

    const user = await authenticateUser(usernameVal, passwordVal);

    if (user) {
      AuthStore.setUser(user);
      showToast('Credentials accepted — proceeding to biometric verification.', 'success');
      setTimeout(() => navigate('eyelock'), 700);
    } else {
      showToast('Invalid username or password. Please try again.', 'error');
    }
  });

  const ids = ['nav-login', 'nav-signup', 'nav-about', 'nav-features', 'link-signup'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (id === 'nav-signup' || id === 'link-signup') navigate('signup');
        else if (id === 'nav-login') navigate('login');
        else if (id === 'nav-about') navigate('about');
        else if (id === 'nav-features') navigate('features');
        else showToast('Action noted.', 'info');
      });
    }
  });
}
