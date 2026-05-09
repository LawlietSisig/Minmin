/* ── Helpers ─────────────────────────────────────────────── */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ── Loader ──────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = $('#loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => (loader.style.display = 'none'), 500);
  }, 900);
});

/* ── Footer year ─────────────────────────────────────────── */
$('#yr').textContent = new Date().getFullYear();

/* ── Theme ───────────────────────────────────────────────── */
const themeBtn = $('#theme-btn');

// Restore saved preference
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '🌙';
}

themeBtn.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  themeBtn.textContent = dark ? '🌙' : '☀';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

/* ── Nav scroll shadow ───────────────────────────────────── */
const navbar = $('#navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── Active nav link ─────────────────────────────────────── */
const navLinks = $$('#navbar ul a');
const sections = $$('section[id]');

new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' }).observe
// observe each section
sections.forEach(s =>
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting)
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -45% 0px' }).observe(s)
);

/* ── Reveal on scroll ────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('active');
    revealObs.unobserve(e.target);
  });
}, { threshold: 0.1 });

$$('.reveal').forEach(el => revealObs.observe(el));

/* ── Skill bars ──────────────────────────────────────────── */
$$('.bar div').forEach(bar => {
  const target = bar.dataset.w + '%';
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    setTimeout(() => (bar.style.width = target), 250);
  }, { threshold: 0.6 }).observe(bar);
});

/* ── Contact form ────────────────────────────────────────── */
const form    = $('#contact-form');
const formMsg = $('#form-msg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#name').value.trim();
  const email = $('#email').value.trim();
  const msg   = $('#message').value.trim();
  const btn   = form.querySelector('button[type=submit]');

  if (!name || !email || !msg) {
    showMsg('Please fill in all fields.', 'err'); return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMsg('Please enter a valid email address.', 'err'); return;
  }

  btn.textContent = 'Sending…';
  btn.disabled = true;

  // Replace setTimeout with a real fetch to Formspree / EmailJS if needed
  setTimeout(() => {
    form.reset();
    btn.textContent = 'Send Message ✉';
    btn.disabled = false;
    showMsg("Message sent! I'll get back to you soon 🎉", 'ok');
  }, 1400);
});

function showMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = type === 'ok' ? 'msg-ok' : 'msg-err';
  setTimeout(() => (formMsg.textContent = ''), 5000);
}