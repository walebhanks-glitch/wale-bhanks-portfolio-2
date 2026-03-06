// ============================================================
// WALE BHANKS PORTFOLIO — script.js
// ============================================================

// ── 1. TYPING ANIMATION ─────────────────────────────────────
const phrases = [
  'Forex Trader',
  'Portfolio Website Developer',
  'Frontend Developer',
  'Personal Brand Website Builder'
];
let pIdx = 0, cIdx = 0, deleting = false, pause = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (pause) { setTimeout(type, 1600); pause = false; return; }
  const current = phrases[pIdx];
  if (!deleting) {
    typedEl.textContent = current.substring(0, cIdx + 1);
    cIdx++;
    if (cIdx === current.length) { pause = true; deleting = true; }
    setTimeout(type, 80);
  } else {
    typedEl.textContent = current.substring(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
    setTimeout(type, 45);
  }
}
type();

// ── 2. SCROLL PROGRESS BAR ──────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', function () {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / total * 100) + '%';
});

// ── 3. ACTIVE NAV LINK ──────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links li a');
const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      const active = document.querySelector('.nav-links li a[href="#' + entry.target.id + '"]');
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(function (s) { sectionObserver.observe(s); });

// ── 4. HAMBURGER / MOBILE NAV ───────────────────────────────
const hamburger = document.getElementById('hamburger');
const sidenav   = document.getElementById('sidenav');
const overlay   = document.getElementById('nav-overlay');

hamburger.addEventListener('click', function () {
  sidenav.classList.toggle('open');
  overlay.classList.toggle('active');
});
overlay.addEventListener('click', function () {
  sidenav.classList.remove('open');
  overlay.classList.remove('active');
});
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    sidenav.classList.remove('open');
    overlay.classList.remove('active');
  });
});

// ── 5. DARK / LIGHT MODE ────────────────────────────────────
const themeBtn   = document.getElementById('theme-toggle');
const htmlEl     = document.documentElement;
const themeIcon  = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');

themeBtn.addEventListener('click', function () {
  const isDark = htmlEl.getAttribute('data-theme') === 'dark';
  htmlEl.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeIcon.textContent  = isDark ? '🌙' : '☀️';
  themeLabel.textContent = isDark ? 'Dark' : 'Light';
});

// ── 6. SCROLL REVEAL ────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObs = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(function (el) { revealObs.observe(el); });

// ── 7. SMOOTH SCROLL ────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── 8. CONTACT FORM ─────────────────────────────────────────
function submitForm() {
  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const service = document.getElementById('f-service').value;
  const message = document.getElementById('f-message').value.trim();

  if (!name || !email || !service || !message) {
    alert('Please fill in all fields before sending.');
    return;
  }

  document.getElementById('form-success').style.display = 'block';

  const subject = encodeURIComponent('Portfolio Inquiry — ' + service);
  const body    = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nService: ' + service + '\n\nMessage:\n' + message);
  window.open('mailto:walebhanks7@gmail.com?subject=' + subject + '&body=' + body);

  setTimeout(function () {
    const waMsg = encodeURIComponent('Hello Wale Bhanks, my name is ' + name + '.\nI am interested in: ' + service + '.\n\n' + message);
    window.open('https://wa.me/2347011439308?text=' + waMsg, '_blank');
  }, 1200);
}