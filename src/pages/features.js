import './login.css';

export function renderFeaturesPage(navigate) {
  const app = document.getElementById('app');

  app.innerHTML = `
  <div class="login-page page">
    <nav class="login-navbar">
      <div class="nav-group left">
        <a href="#" class="nav-link red-border" id="nav-login">LOGIN</a>
        <a href="#" class="nav-link cyan-border" id="nav-signup">SIGN UP</a>
      </div>
      
      <div class="login-logo">EYE-LOCK</div>
      
      <div class="nav-group right">
        <a href="#" class="nav-link cyan-border" id="nav-about">ABOUT</a>
        <a href="#" class="nav-link red-border active-glow" id="nav-features">FEATURES</a>
      </div>
    </nav>

    <main class="login-container">
      <div class="login-card glass-card content-card features-page-card">
        <h2 class="card-title">PROJECT FEATURES</h2>
        
        <div class="features-list">
          <div class="feature-card">
            <span class="feature-icon">👁</span>
            <h4>Liveness Detection</h4>
            <p>Monitors natural blink patterns to verify a real human presence.</p>
          </div>
          
          <div class="feature-card">
            <span class="feature-icon">🛡</span>
            <h4>Iris Mapping</h4>
            <p>High-resolution scanning of 240+ biometric points in the iris.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">⚡</span>
            <h4>Instant Sync</h4>
            <p>Verification happens in under 400ms for a seamless experience.</p>
          </div>

          <div class="feature-card">
            <span class="feature-icon">🔒</span>
            <h4>Edge Security</h4>
            <p>Zero-trust architecture where data stays on your local hardware.</p>
          </div>
        </div>

        <button class="btn-auth-submit" id="back-to-landing-feat">GO BACK</button>
      </div>
    </main>
  </div>`;

  const ids = ['nav-login', 'nav-signup', 'nav-about', 'nav-features', 'back-to-landing-feat'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (id === 'nav-login') navigate('login');
        else if (id === 'nav-signup') navigate('signup');
        else if (id === 'nav-about') navigate('about');
        else if (id === 'back-to-landing-feat') navigate('landing');
      });
    }
  });
}
