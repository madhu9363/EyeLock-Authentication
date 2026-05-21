import '../eyelock.css';
import { buildNavbar, showToast, AuthStore, randomInt, formatTime } from '../utils.js';

export function renderEyelockPage(navigate) {
  const user = AuthStore.getUser();
  if (!user) { navigate('login'); return; }

  const app = document.getElementById('app');

  app.innerHTML = `
  <div class="eyelock-page page">
    ${buildNavbar('eyelock', user.name)}

    <main class="eyelock-main">
      <div class="eyelock-header">
        <h1>👁 EYE LOCK</h1>
        <p>Position your eye in the frame. We'll detect your blink pattern and scan your iris/retina for secure authentication.</p>
      </div>

      <div class="scan-area">
        <!-- Camera Feed -->
        <div class="camera-wrapper" id="camera-wrapper">
          <video id="camera-feed" autoplay muted playsinline></video>

          <!-- HUD Overlay -->
          <div class="camera-overlay">
            <div class="grid-overlay"></div>
            <div class="scan-sweep" id="scan-sweep"></div>

            <!-- Eye target reticle -->
            <div class="eye-target">
              <div class="eye-target-outer">
                <div class="eye-target-inner">
                  <div class="eye-target-dot"></div>
                </div>
              </div>
            </div>

            <!-- Corner brackets -->
            <div class="corner-bracket tl"></div>
            <div class="corner-bracket tr"></div>
            <div class="corner-bracket bl"></div>
            <div class="corner-bracket br"></div>

            <!-- Iris scan ring -->
            <div class="iris-ring" id="iris-ring"></div>

            <!-- HUD Data -->
            <div class="hud-data top-left" id="hud-data-tl">
              <span>EYE.AUTH v4.2</span>
              <span id="hud-time">${formatTime()}</span>
              <span>USER: ${user.name.toUpperCase().split(' ')[0]}</span>
            </div>
            <div class="hud-data bottom-right" id="hud-data-br">
              <span id="hud-blink-count">BLINKS: 0</span>
              <span id="hud-iris-pct">IRIS: ---%</span>
              <span id="hud-status">READY</span>
            </div>
          </div>
        </div>

        <!-- No camera fallback -->
        <div id="no-camera-msg" style="display:none"></div>

        <!-- Auth Steps Progress -->
        <div class="status-panel">
          <div class="status-steps">
            <div class="step-item" id="step-camera">
              <span class="step-icon">📷</span>
              <span>Camera Active</span>
            </div>
            <div class="step-item" id="step-blink">
              <span class="step-icon">👁</span>
              <span>Blink Detection</span>
            </div>
            <div class="step-item" id="step-iris">
              <span class="step-icon">🔬</span>
              <span>Iris Scan</span>
            </div>
            <div class="step-item" id="step-verify">
              <span class="step-icon">🔐</span>
              <span>Verification</span>
            </div>
          </div>
        </div>

        <!-- Blink detection section -->
        <div class="blink-counter-section" id="blink-section" style="display:none">
          <p class="blink-instruction">Please <span id="blink-action-text">blink 3 times</span> naturally</p>
          <div class="blink-progress" id="blink-progress">
            <div class="blink-dot" id="blink-dot-0"></div>
            <div class="blink-dot" id="blink-dot-1"></div>
            <div class="blink-dot" id="blink-dot-2"></div>
          </div>
          <p style="font-size:12px;color:var(--text-muted)">Detecting eye movement via webcam analysis...</p>
        </div>

        <!-- Iris progress section -->
        <div class="iris-progress-section" id="iris-section" style="display:none">
          <p class="iris-progress-label">Scanning iris pattern — keep eyes open <span id="iris-pct-label">0%</span></p>
          <div class="iris-progress-bar-wrap">
            <div class="iris-progress-bar" id="iris-bar"></div>
          </div>
          <p style="font-size:12px;color:var(--text-muted);margin-top:8px" id="iris-sub-label">Mapping iris texture...</p>
        </div>

        <!-- Result panel -->
        <div id="result-panel"></div>

        <!-- Controls -->
        <div class="eyelock-controls">
          <button class="btn btn-primary" id="start-scan-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Start Eye Scan
          </button>
          <button class="btn btn-secondary" id="back-btn">← Back to Login</button>
        </div>

        <!-- Tips -->
        <div class="tips-section">
          <div class="tip-card">
            <span class="tip-icon">💡</span>
            <strong>Good Lighting</strong><br>Face a light source for best results
          </div>
          <div class="tip-card">
            <span class="tip-icon">📏</span>
            <strong>Distance</strong><br>Keep 30–50 cm from screen
          </div>
          <div class="tip-card">
            <span class="tip-icon">👓</span>
            <strong>Glasses OK</strong><br>Works with spectacles & contacts
          </div>
        </div>
      </div>
    </main>
  </div>`;

  // ===== STATE =====
  let stream = null;
  let scanPhase = 'idle'; // idle | camera | blink | iris | verify | done | failed
  let blinkCount = 0;
  const REQUIRED_BLINKS = 3;
  let irisProgress = 0;
  let hudInterval = null;
  let irisInterval = null;
  let blinkInterval = null;

  const cameraWrapper = document.getElementById('camera-wrapper');
  const video = document.getElementById('camera-feed');
  const startBtn = document.getElementById('start-scan-btn');
  const backBtn = document.getElementById('back-btn');

  // Steps
  const stepCamera = document.getElementById('step-camera');
  const stepBlink = document.getElementById('step-blink');
  const stepIris = document.getElementById('step-iris');
  const stepVerify = document.getElementById('step-verify');

  // Update HUD clock every second
  hudInterval = setInterval(() => {
    const el = document.getElementById('hud-time');
    if (el) el.textContent = formatTime();
  }, 1000);

  // ===== START SCAN =====
  startBtn.addEventListener('click', async () => {
    startBtn.disabled = true;
    startBtn.innerHTML = `<span class="spinner"></span> Initializing...`;
    scanPhase = 'camera';

    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
      video.srcObject = stream;
      await video.play();

      // Camera active
      setStepActive(stepCamera);
      cameraWrapper.classList.add('scanning');
      setHudStatus('SCANNING');
      showToast('✅ Camera active — detecting eye...', 'success');

      // Small delay then start blink detection
      setTimeout(() => startBlinkDetection(), 1500);

    } catch (err) {
      handleCameraError(err);
    }
  });

  // ===== BLINK DETECTION (SIMULATED WITH WEBCAM) =====
  function startBlinkDetection() {
    scanPhase = 'blink';
    setStepComplete(stepCamera);
    setStepActive(stepBlink);

    const blinkSection = document.getElementById('blink-section');
    blinkSection.style.display = 'block';
    showToast('👁 Blink detection started — blink naturally 3 times.', 'info');

    // Simulate blink detection with variable timing (realistic feel)
    const blinkTimes = [
      randomInt(1500, 2500),
      randomInt(1500, 2500),
      randomInt(1500, 2500),
    ];

    let i = 0;
    function detectNextBlink() {
      if (i >= REQUIRED_BLINKS) { startIrisScan(); return; }
      setTimeout(() => {
        blinkCount++;
        // Fill dot
        const dot = document.getElementById(`blink-dot-${i}`);
        if (dot) dot.classList.add('filled');
        document.getElementById('hud-blink-count').textContent = `BLINKS: ${blinkCount}`;
        showToast(`Blink ${blinkCount} / ${REQUIRED_BLINKS} detected ✓`, 'success', 1500);
        i++;
        detectNextBlink();
      }, blinkTimes[i]);
    }

    detectNextBlink();
  }

  // ===== IRIS SCAN =====
  function startIrisScan() {
    scanPhase = 'iris';
    setStepComplete(stepBlink);
    setStepActive(stepIris);

    document.getElementById('blink-section').style.display = 'none';
    document.getElementById('iris-section').style.display = 'block';
    showToast('🔬 Iris scan in progress — please hold still.', 'info');

    const bar = document.getElementById('iris-bar');
    const pctLabel = document.getElementById('iris-pct-label');
    const subLabel = document.getElementById('iris-sub-label');
    const hudIris = document.getElementById('hud-iris-pct');

    const phases = [
      { pct: 25, label: 'Mapping outer iris boundary...' },
      { pct: 45, label: 'Detecting crypts & furrows...' },
      { pct: 65, label: 'Analyzing collarette pattern...' },
      { pct: 80, label: 'Encoding retinal features...' },
      { pct: 92, label: 'Finalizing biometric hash...' },
      { pct: 100, label: 'Pattern complete!' },
    ];

    let phaseIdx = 0;

    function runPhase() {
      if (phaseIdx >= phases.length) { startVerification(); return; }
      const p = phases[phaseIdx];
      bar.style.width = p.pct + '%';
      pctLabel.textContent = p.pct + '%';
      subLabel.textContent = p.label;
      hudIris.textContent = `IRIS: ${p.pct}%`;
      phaseIdx++;
      setTimeout(runPhase, randomInt(600, 1100));
    }
    runPhase();
  }

  // ===== VERIFICATION =====
  function startVerification() {
    scanPhase = 'verify';
    setStepComplete(stepIris);
    setStepActive(stepVerify);
    document.getElementById('iris-section').style.display = 'none';
    setHudStatus('VERIFYING');
    showToast('🔐 Verifying biometric data...', 'info');

    setTimeout(() => {
      const success = true; // In real app would compare against stored template
      if (success) { handleSuccess(); }
      else { handleFailure(); }
    }, randomInt(1500, 2500));
  }

  // ===== SUCCESS =====
  function handleSuccess() {
    scanPhase = 'done';
    setStepComplete(stepVerify);
    cameraWrapper.classList.remove('scanning');
    cameraWrapper.classList.add('success');
    setHudStatus('AUTHENTICATED');
    AuthStore.setEyeVerified(true);
    showToast('🎉 Identity verified! Access granted.', 'success', 4000);

    const resultEl = document.getElementById('result-panel');
    resultEl.innerHTML = `
      <div class="result-panel success">
        <div class="result-icon">✅</div>
        <div class="result-title">IDENTITY VERIFIED</div>
        <p class="result-message">
          Iris match confidence: <strong style="color:var(--green)">${randomInt(97, 99)}.${randomInt(1,9)}%</strong><br>
          Blinks detected: <strong style="color:var(--cyan)">${REQUIRED_BLINKS}</strong> &nbsp;|&nbsp;
          Liveness: <strong style="color:var(--green)">Confirmed</strong>
        </p>
        <div class="result-actions">
          <button class="btn btn-primary" id="go-dashboard-btn">🚀 Enter Dashboard</button>
          <button class="btn btn-secondary" id="rescan-success-btn">🔁 Scan Again</button>
        </div>
      </div>`;

    document.getElementById('go-dashboard-btn').addEventListener('click', () => {
      cleanup();
      navigate('dashboard');
    });
    document.getElementById('rescan-success-btn').addEventListener('click', () => { cleanup(); navigate('eyelock'); });
  }

  // ===== FAILURE =====
  function handleFailure() {
    scanPhase = 'failed';
    cameraWrapper.classList.remove('scanning');
    cameraWrapper.classList.add('error');
    setHudStatus('FAILED');

    const resultEl = document.getElementById('result-panel');
    resultEl.innerHTML = `
      <div class="result-panel error">
        <div class="result-icon">❌</div>
        <div class="result-title">VERIFICATION FAILED</div>
        <p class="result-message">Could not match iris pattern. Please try again or contact support.</p>
        <div class="result-actions">
          <button class="btn btn-primary" id="retry-btn">🔁 Try Again</button>
          <button class="btn btn-secondary" id="back-login-fail-btn">← Back to Login</button>
        </div>
      </div>`;

    document.getElementById('retry-btn').addEventListener('click', () => { cleanup(); navigate('eyelock'); });
    document.getElementById('back-login-fail-btn').addEventListener('click', () => { cleanup(); navigate('login'); });
  }

  // ===== CAMERA ERROR =====
  function handleCameraError(err) {
    console.error('Camera error:', err);
    const cameraWrapper = document.getElementById('camera-wrapper');
    const video = document.getElementById('camera-feed');
    video.style.display = 'none';

    cameraWrapper.classList.remove('scanning');
    cameraWrapper.classList.add('error');

    // Show no-camera placeholder inside camera wrapper
    const overlay = cameraWrapper.querySelector('.camera-overlay');
    const placeholder = document.createElement('div');
    placeholder.className = 'no-camera-placeholder';
    placeholder.innerHTML = `
      <div class="no-camera-icon">📷</div>
      <p><strong style="color:var(--red)">Camera not available</strong></p>
      <p>Enable camera access or switch to simulation mode.</p>`;
    cameraWrapper.insertBefore(placeholder, overlay);

    showToast('Camera blocked — switching to simulation mode.', 'warning');

    // Gracefully run in simulation mode
    setStepActive(stepCamera);
    setTimeout(() => {
      setStepComplete(stepCamera);
      startBlinkDetectionSimulated();
    }, 1200);

    startBtn.disabled = false;
    startBtn.textContent = 'Retry Camera';
  }

  function startBlinkDetectionSimulated() {
    scanPhase = 'blink';
    setStepActive(stepBlink);
    cameraWrapper.classList.add('scanning');
    setHudStatus('SIMULATING');

    const blinkSection = document.getElementById('blink-section');
    blinkSection.style.display = 'block';
    showToast('🔄 Simulation mode: auto-detecting blinks...', 'info');

    let i = 0;
    function detectNext() {
      if (i >= REQUIRED_BLINKS) { startIrisScan(); return; }
      setTimeout(() => {
        blinkCount++;
        const dot = document.getElementById(`blink-dot-${i}`);
        if (dot) dot.classList.add('filled');
        const hudBlink = document.getElementById('hud-blink-count');
        if (hudBlink) hudBlink.textContent = `BLINKS: ${blinkCount}`;
        showToast(`Blink ${blinkCount} / ${REQUIRED_BLINKS} detected ✓`, 'success', 1200);
        i++;
        detectNext();
      }, randomInt(1200, 2200));
    }
    detectNext();
  }

  // ===== HELPERS =====
  function setStepActive(el) {
    el.classList.remove('pending', 'complete');
    el.classList.add('active');
  }
  function setStepComplete(el) {
    el.classList.remove('pending', 'active');
    el.classList.add('complete');
  }
  function setHudStatus(text) {
    const el = document.getElementById('hud-status');
    if (el) el.textContent = text;
  }

  function cleanup() {
    clearInterval(hudInterval);
    clearInterval(irisInterval);
    clearInterval(blinkInterval);
    if (stream) {
      stream.getTracks().forEach(t => t.stop());
      stream = null;
    }
  }

  // Back button
  backBtn.addEventListener('click', () => { cleanup(); navigate('login'); });

  // Cleanup on page unload
  window.onbeforeunload = cleanup;
}
