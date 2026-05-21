import './login.css';

export function renderAboutPage(navigate) {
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
        <a href="#" class="nav-link cyan-border active-glow" id="nav-about">ABOUT</a>
        <a href="#" class="nav-link red-border" id="nav-features">FEATURES</a>
      </div>
    </nav>

    <main class="login-container">
      <div class="login-card glass-card content-card">
        <h2 class="card-title">ABOUT PROJECT</h2>
        
        <div class="about-content">
          <p><strong>EYE-LOCK</strong> is an advanced biometric security platform designed to secure digital identities using the most unique signatures in nature: your eyes.</p>
          
          <div class="content-section">
            <h3 class="section-subtitle">THE TECHNOLOGY</h3>
            <p>We leverage advanced blink-detection algorithms and iris pattern mapping to ensure that authentication is not only secure but also "live" — protecting you against photos and video spoofs.</p>
          </div>

          <div class="content-section">
            <h3 class="section-subtitle">OUR VISION</h3>
            <p>Our goal is to eliminate the need for vulnerable passwords by creating a world where your presence is your key. Privacy is at our core; all biometric data is processed locally and never uploaded to any server.</p>
          </div>
        </div>

        <button class="btn-auth-submit" id="back-to-landing">BACK TO HOME</button>
      </div>
    </main>
  </div>`;

  const ids = ['nav-login', 'nav-signup', 'nav-about', 'nav-features', 'back-to-landing'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (id === 'nav-login') navigate('login');
        else if (id === 'nav-signup') navigate('signup');
        else if (id === 'nav-features') navigate('features');
        else if (id === 'back-to-landing') navigate('landing');
      });
    }
  });
}
