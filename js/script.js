// ===== Mobile menu =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== Opening hours status =====
// 0 = domingo ... 6 = sábado. null = fechado.
const HOURS = {
  0: [11 * 60 + 30, 17 * 60 + 30],
  1: null,
  2: [17 * 60 + 30, 22 * 60 + 30],
  3: [17 * 60 + 30, 22 * 60 + 30],
  4: [11 * 60 + 30, 22 * 60 + 30],
  5: [11 * 60 + 30, 23 * 60],
  6: [11 * 60 + 30, 23 * 60],
};

function updateOpenStatus() {
  const statusEl = document.getElementById('open-status');
  if (!statusEl) return;

  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const range = HOURS[day];
  const isOpen = range && minutes >= range[0] && minutes < range[1];

  statusEl.textContent = isOpen ? '🟢 Aberto agora' : '🔴 Fechado no momento';
  statusEl.classList.toggle('is-open', isOpen);
  statusEl.classList.toggle('is-closed', !isOpen);

  const rows = document.querySelectorAll('#hours-table tr');
  rows.forEach(row => {
    row.classList.toggle('today', Number(row.dataset.day) === day);
  });
}
updateOpenStatus();
setInterval(updateOpenStatus, 60 * 1000);

// ===== Festival countdown =====
// Festival À Brasileira: 14–16 jul 2026 (horário de Brasília, UTC-3)
const festivalEnd = new Date('2026-07-16T23:59:59-03:00').getTime();
const countdownEl = document.getElementById('countdown');
let countdownTimer = null;

function updateCountdown() {
  if (!countdownEl) return;

  const now = Date.now();
  const diff = festivalEnd - now;

  if (diff <= 0) {
    countdownEl.innerHTML = '<span style="font-size:0.95rem;color:var(--text-muted)">Festival encerrado — fique de olho nas próximas edições!</span>';
    if (countdownTimer) clearInterval(countdownTimer);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-min').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-sec').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
if (countdownEl) countdownTimer = setInterval(updateCountdown, 1000);

// ===== Header shrink on scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(0,0,0,0.35)' : 'none';
});
