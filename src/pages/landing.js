import './login.css';

export function renderLandingPage(navigate) {
  console.log('Rendering landing page...');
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
          <a href="#" class="nav-link red-border" id="nav-features">FEATURES</a>
        </div>
      </nav>

      <main class="hero">
        <h1 class="hero-title">
          <span class="text-gradient">UNLOCK WITH A<br/>GLANCE</span>
        </h1>
        <p class="hero-subtitle">
          Next-generation biometric security using advanced eye-tracking technology.
        </p>
        
        <button class="btn-get-started" id="btn-get-started">
          GET STARTED
        </button>
      </main>

      <section class="features-grid">
        <div class="feature-item">
          <h3 class="feature-title">SECURE</h3>
          <p class="feature-desc">Your unique eye pattern is<br/>your key.</p>
        </div>
        <div class="feature-item">
          <h3 class="feature-title">FAST</h3>
          <p class="feature-desc">Authentication in<br/>milliseconds.</p>
        </div>
        <div class="feature-item">
          <h3 class="feature-title">PRIVATE</h3>
          <p class="feature-desc">Biometric data never leaves<br/>your local device.</p>
        </div>
      </section>
    </div>
  `;

  // Event Listeners
  const navLinks = ['nav-login', 'nav-signup', 'nav-about', 'nav-features', 'btn-get-started'];
  navLinks.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (id === 'nav-signup') navigate('signup');
        else if (id === 'nav-about') navigate('about');
        else if (id === 'nav-features') navigate('features');
        else navigate('login');
      });
    }
  });
}
