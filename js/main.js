// ===== Navigation : ombre au scroll + tiroir mobile =====
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
const overlay = document.getElementById('navOverlay');
const closeBtn = document.getElementById('navClose');

window.addEventListener('scroll', () => nav.classList.toggle('is-scrolled', window.scrollY > 10));

function setMenu(open) {
  links.classList.toggle('is-open', open);
  nav.classList.toggle('menu-open', open);
  document.body.classList.toggle('no-scroll', open);
  overlay.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  if (open) closeBtn.focus();
}
toggle.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
closeBtn.addEventListener('click', () => { setMenu(false); toggle.focus(); });
overlay.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ===== Pages : une page visible à la fois, adresse #/page =====
const pages = [...document.querySelectorAll('.page')];
function showPage() {
  const id = location.hash.replace(/^#\/?/, '') || 'accueil';
  const target = pages.find(p => p.id === id) || pages[0];
  pages.forEach(p => p.classList.toggle('is-active', p === target));
  document.querySelectorAll('[data-page]').forEach(a => {
    const current = a.dataset.page === target.id;
    a.classList.toggle('is-current', current);
    if (current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();

// ===== Compteurs animés =====
const counters = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 1500, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countObserver.unobserve(el);
  });
}, { threshold: .5 });
counters.forEach(c => countObserver.observe(c));

// ===== Apparition des sections =====
const revealTargets = document.querySelectorAll('.section h2, .card, .qual, .honours li, .timeline li, .values li, .gallery__item, .form, .stat, .about__img');
revealTargets.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObserver.unobserve(e.target); }
  });
}, { threshold: .15 });
revealTargets.forEach(el => revealObserver.observe(el));

// ===== Filtre des compétitions =====
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    document.querySelectorAll('#cards .card').forEach(card => {
      card.classList.toggle('is-hidden', f !== 'all' && card.dataset.cat !== f);
    });
  });
});

// ===== Lightbox galerie =====
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
const photos = [...document.querySelectorAll('a.gallery__item')];
let current = 0;
function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  lbImg.src = photos[current].href;
  lbImg.alt = photos[current].querySelector('img')?.alt || '';
  lightbox.hidden = false;
}
photos.forEach((item, i) => item.addEventListener('click', e => { e.preventDefault(); showPhoto(i); }));
lightbox.addEventListener('click', e => {
  if (e.target.closest('.lightbox__prev')) showPhoto(current - 1);
  else if (e.target.closest('.lightbox__next')) showPhoto(current + 1);
  else if (e.target !== lbImg) lightbox.hidden = true;
});
document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') lightbox.hidden = true;
  else if (e.key === 'ArrowLeft') showPhoto(current - 1);
  else if (e.key === 'ArrowRight') showPhoto(current + 1);
});

// ===== Formulaire de contact (ouvre la messagerie) =====
const CONTACT_EMAIL = 'ibrahimissasamsou@gmail.com';
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`[Site] ${d.get('objet')} — ${d.get('nom')}`);
  const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('nom')} — ${d.get('email')}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
