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

// ===== Anciens liens (site à une page, adresses #/page) : redirection vers la bonne page =====
const OLD_LINKS = { accueil: 'index.html', apropos: 'a-propos.html', parcours: 'parcours.html', competitions: 'competitions.html',
  qualifications: 'qualifications.html', galerie: 'galerie.html', contact: 'contact.html' };
const oldLink = location.hash.match(/^#\/([a-z]+)$/);
if (oldLink && OLD_LINKS[oldLink[1]]) location.replace(OLD_LINKS[oldLink[1]]);

// ===== Page en cours : lien du menu mis en évidence =====
const currentPage = document.body.dataset.page;
document.querySelectorAll('a[data-page]').forEach(a => {
  if (a.dataset.page === currentPage) { a.classList.add('is-current'); a.setAttribute('aria-current', 'page'); }
});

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

// ===== Lightbox (page Galerie uniquement) =====
const lightbox = document.getElementById('lightbox');
if (lightbox) {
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
}

// ===== Formulaire de contact (page Contact uniquement, ouvre la messagerie) =====
const CONTACT_EMAIL = 'ibrahimissasamsou@gmail.com';
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`[Site] ${d.get('objet')}, ${d.get('nom')}`);
  const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('nom')}, ${d.get('email')}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
