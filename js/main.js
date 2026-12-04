// ===== Navigation : fond au scroll + menu mobile =====
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

window.addEventListener('scroll', () => nav.classList.toggle('is-scrolled', window.scrollY > 40));

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('is-open');
  nav.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('is-open');
  nav.classList.remove('menu-open');
  toggle.setAttribute('aria-expanded', false);
}));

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
const revealTargets = document.querySelectorAll('.section h2, .card, .qual, .timeline li, .values li, .gallery__item, .form, .stat, .about__img');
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
document.querySelectorAll('a.gallery__item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    lbImg.src = item.href;
    lbImg.alt = item.querySelector('img')?.alt || '';
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', e => { if (e.target !== lbImg) lightbox.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.hidden = true; });

// ===== Formulaire de contact (ouvre la messagerie) =====
// À COMPLÉTER : remplacez par l'adresse email réelle
const CONTACT_EMAIL = 'contact@exemple.com';
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`[Site] ${d.get('objet')} — ${d.get('nom')}`);
  const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('nom')} — ${d.get('email')}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
