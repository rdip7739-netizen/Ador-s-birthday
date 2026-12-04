(() => {
  const zone = 'Asia/Dhaka';
  // Bangladesh midnight: 14 Dec 2026 00:00 Asia/Dhaka = 13 Dec 2026 18:00 UTC.
  const targetUtc = Date.UTC(2026, 11, 13, 18, 0, 0);
  const countdownScreen = document.getElementById('countdown-screen');
  const birthdayScreen = document.getElementById('birthday-screen');
  const pages = [...document.querySelectorAll('.story-page')];
  const progress = document.getElementById('story-progress');
  const label = document.getElementById('screen-label');
  let current = 0;
  let celebrated = false;

  const pageNames = ['A birthday for BTS', 'Little memories', 'A letter from your brother', 'Photo moments', 'One final wish'];
  progress.innerHTML = pages.map(() => '<span></span>').join('');
  const bars = [...progress.children];

  function dhakaParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    }).formatToParts(date);
    return Object.fromEntries(parts.map(p => [p.type, p.value]));
  }
  function isBirthdayStarted() {
    // Compare absolute instants, so the visitor's device timezone cannot shift the reveal.
    return Date.now() >= targetUtc;
  }
  function updateCountdown() {
    if (isBirthdayStarted()) { showBirthday(); return; }
    const remaining = Math.max(0, targetUtc - Date.now());
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining % 86400000) / 3600000),
      minutes: Math.floor((remaining % 3600000) / 60000),
      seconds: Math.floor((remaining % 60000) / 1000)
    };
    Object.entries(values).forEach(([id, value]) => {
      const node = document.getElementById(id);
      if (node) node.textContent = String(value).padStart(2, '0');
    });
  }
  function showBirthday() {
    if (celebrated) return;
    celebrated = true;
    countdownScreen.classList.add('hidden');
    birthdayScreen.classList.remove('hidden');
    showPage(0);
    confetti(100);
  }
  function showPage(index) {
    current = Math.max(0, Math.min(pages.length - 1, index));
    pages.forEach((page, i) => page.classList.toggle('active', i === current));
    bars.forEach((bar, i) => {
      bar.classList.toggle('done', i < current);
      bar.classList.toggle('current', i === current);
    });
    label.textContent = pageNames[current];
    document.getElementById('prev-button').style.visibility = current === 0 ? 'hidden' : 'visible';
    document.getElementById('next-control').style.visibility = current === pages.length - 1 ? 'hidden' : 'visible';
    if (current === pages.length - 1) confetti(28);
  }
  function next() { if (current < pages.length - 1) showPage(current + 1); }
  function previous() { if (current > 0) showPage(current - 1); }
  document.querySelectorAll('[data-next]').forEach(button => button.addEventListener('click', next));
  document.getElementById('prev-button').addEventListener('click', previous);
  document.getElementById('next-control').addEventListener('click', next);
  document.getElementById('replay-button').addEventListener('click', () => { showPage(0); confetti(55); });

  // Simple touch navigation: swipe left/right between story cards.
  let touchX = null;
  birthdayScreen.addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  birthdayScreen.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) dx < 0 ? next() : previous();
    touchX = null;
  }, { passive: true });

  function confetti(amount) {
    const layer = document.getElementById('confetti-layer');
    const symbols = ['✦', '♡', '✧', '•'];
    for (let i = 0; i < amount; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.color = ['#f4c7cf', '#f1d2a7', '#ffffff', '#d9c2ee'][Math.floor(Math.random() * 4)];
      piece.style.fontSize = `${10 + Math.random() * 12}px`;
      piece.style.animationDuration = `${3 + Math.random() * 4}s`;
      piece.style.animationDelay = `${Math.random() * 1.2}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 8500);
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
