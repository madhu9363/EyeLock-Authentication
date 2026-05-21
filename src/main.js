import './style.css';
import { renderLoginPage } from './pages/login.js';
import { renderEyelockPage } from './pages/eyelock.js';
import { renderLandingPage } from './pages/landing.js';
import { renderDashboardPage } from './pages/dashboard.js';
import { renderSignupPage } from './pages/signup.js';
import { renderAboutPage } from './pages/about.js';
import { renderFeaturesPage } from './pages/features.js';

// ===== SIMPLE CLIENT-SIDE ROUTER =====
const routes = {
  landing: renderLandingPage,
  login: renderLoginPage,
  signup: renderSignupPage,
  about: renderAboutPage,
  features: renderFeaturesPage,
  eyelock: renderEyelockPage,
  dashboard: renderDashboardPage,
};

function navigate(page) {
  const render = routes[page] || routes.landing;
  // Use replaceState to track current page
  history.pushState({ page }, '', `#${page}`);
  render(navigate);
  // Scroll to top on navigation
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle browser back/forward
window.addEventListener('popstate', (e) => {
  const page = e.state?.page || 'landing';
  const render = routes[page] || routes.landing;
  render(navigate);
});

// ===== BOOT =====
console.log('Main.js loading...');
const initialPage = window.location.hash.replace('#', '') || 'landing';
console.log('Initial page:', initialPage);
if (document.readyState === 'loading') {
  console.log('Waiting for DOMContentLoaded');
  window.addEventListener('DOMContentLoaded', () => navigate(initialPage));
} else {
  console.log('DOM already loaded, navigating...');
  navigate(initialPage);
}
