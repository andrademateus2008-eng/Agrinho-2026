/* =============================================
   AGRINHO 2026 — script.js
   ============================================= */

'use strict';

/* ---------- NAVBAR: scroll effect ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ---------- HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ---------- HERO PARTICLES ---------- */
(function createParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  const SYMBOLS = ['🌿', '🌾', '🍃', '🌱', '✨', '🌻', '💧'];
  const COUNT   = window.innerWidth < 600 ? 18 : 34;

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement('span');
    el.className = 'particle';
    el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    const size  = Math.random() * 1.4 + 0.6;        // 0.6 – 2rem
    const left  = Math.random() * 100;               // %
    const delay = Math.random() * 12;                // s
    const dur   = Math.random() * 10 + 12;           // 12 – 22s
    const drift = (Math.random() - 0.5) * 120;       // px horizontal drift

    Object.assign(el.style, {
      position:    'absolute',
      bottom:      '-40px',
      left:        `${left}%`,
      fontSize:    `${size}rem`,
      opacity:     Math.random() * 0.35 + 0.15,
      animation:   `floatUp ${dur}s ${delay}s linear infinite`,
      '--drift':   `${drift}px`,
      pointerEvents: 'none',
      userSelect:  'none',
    });

    container.appendChild(el);
  }

  /* inject keyframes once */
  if (!document.getElementById('particle-style')) {
    const style = document.createElement('style');
    style.id = 'particle-style';
    style.textContent = `
      @keyframes floatUp {
        0%   { transform: translateY(0)          translateX(0)           rotate(0deg);   opacity: .2; }
        50%  { transform: translateY(-50vh)      translateX(var(--drift)) rotate(180deg); opacity: .35; }
        100% { transform: translateY(-105vh)     translateX(0)           rotate(360deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();

/* ---------- HERO STATS COUNTER ---------- */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 2000; // ms
  const step     = 16;   // ~60fps
  const steps    = duration / step;
  const increment = target / steps;
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString('pt-BR');
  }, step);
}

/* ---------- INTERSECTION OBSERVER ---------- */
const observerOptions = { threshold: 0.2 };

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* Pilar cards reveal */
const pilarObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card  = entry.target;
      const delay = parseInt(card.dataset.delay || 0, 10);
      setTimeout(() => card.classList.add('visible'), delay);
      pilarObserver.unobserve(card);
    }
  });
}, observerOptions);

document.querySelectorAll('.pilar-card').forEach(card => pilarObserver.observe(card));

/* Generic fade-in for other sections */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '1';
      entry.target.style.transform = 'translateY(0)';
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(
  '.categoria-card, .gal-item, .cta-form-wrapper, .cta-text'
).forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(32px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  fadeObserver.observe(el);
});

/* ---------- FORM SUBMISSION ---------- */
const form    = document.getElementById('cta-form');
const formMsg = document.getElementById('form-msg');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome   = document.getElementById('nome').value.trim();
    const email  = document.getElementById('email').value.trim();
    const perfil = document.getElementById('perfil').value;

    /* Basic validation */
    if (!nome || !email) {
      showMsg('⚠️ Preencha nome e e-mail.', '#c0392b');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('⚠️ E-mail inválido.', '#c0392b');
      return;
    }

    /* Simulate async submission */
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled    = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {
      showMsg(`✅ Obrigado, ${nome}! Você receberá novidades em breve.`, '#2d6a35');
      form.reset();
      btn.disabled    = false;
      btn.textContent = 'Enviar';
    }, 1400);
  });
}

function showMsg(text, color) {
  formMsg.textContent  = text;
  formMsg.style.color  = color;
  setTimeout(() => { formMsg.textContent = ''; }, 5000);
}

/* ---------- GALERIA: hover tilt ---------- */
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / rect.width  * 8;
    const dy   = (e.clientY - cy) / rect.height * 8;
    item.style.transform = `perspective(800px) rotateY(${dx}deg) rotateX(${-dy}deg) scale(1.03)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});

/* ---------- SMOOTH ACTIVE NAV LINK ---------- */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* Style for active nav link */
(function addActiveStyle() {
  const s = document.createElement('style');
  s.textContent = `.nav-links a.active { color: var(--sun) !important; }`;
  document.head.appendChild(s);
})();

/* ---------- CONSOLE EASTER EGG ---------- */
console.log('%c🌿 AGRINHO 2026', 'font-size:24px;color:#2d6a35;font-weight:bold;');
console.log('%cAgro forte, futuro sustentável: equilíbrio entre produção e meio ambiente.', 'color:#4caf6a;font-size:13px;');
