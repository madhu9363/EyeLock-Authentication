import './login.css';
import { showToast, AuthStore } from '../utils.js';

export function renderSignupPage(navigate) {
  const app = document.getElementById('app');

  app.innerHTML = `
  <div class="login-page page">
    <nav class="login-navbar">
      <div class="nav-group left">
        <a href="#" class="nav-link cyan-border" id="nav-login">LOGIN</a>
        <a href="#" class="nav-link red-border active-glow" id="nav-signup">SIGN UP</a>
      </div>
      
      <div class="login-logo">EYE-LOCK</div>
      
      <div class="nav-group right">
        <a href="#" class="nav-link cyan-border" id="nav-about">ABOUT</a>
        <a href="#" class="nav-link red-border" id="nav-features">FEATURES</a>
      </div>
    </nav>

    <main class="login-container">
      <div class="login-card glass-card">
        <h2 class="card-title">CREATE ACCOUNT</h2>
        
        <form id="signup-form" class="auth-form">
          <div class="input-group">
            <label for="reg-username">Username</label>
            <input type="text" id="reg-username" placeholder=" " required />
            <div class="input-line"></div>
          </div>

          <div class="input-group">
            <label for="reg-email">Email</label>
            <input type="email" id="reg-email" placeholder=" " required />
            <div class="input-line"></div>
          </div>

          <div class="input-group">
            <label for="reg-password">Password</label>
            <input type="password" id="reg-password" placeholder=" " required />
            <div class="input-line"></div>
          </div>

          <button type="submit" class="btn-auth-submit" id="signup-submit">SIGN UP</button>
        </form>

        <p class="auth-footer">
          Already have an account? <a href="#" id="link-login">Login</a>
        </p>
      </div>
    </main>
  </div>`;

  // Event listeners
  document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Account created successfully! Please login.', 'success');
    setTimeout(() => navigate('login'), 1000);
  });

  const ids = ['nav-login', 'nav-signup', 'nav-about', 'nav-features', 'link-login'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (id === 'nav-login' || id === 'link-login') navigate('login');
        else if (id === 'nav-about') navigate('about');
        else if (id === 'nav-features') navigate('features');
        else showToast('Action noted.', 'info');
      });
    }
  });
}
