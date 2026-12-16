const seasonalAssets = {
  summer: {
    label: 'Лето в VE art resort',
    hero: 'https://veresort.ru/wp-content/uploads/2025/12/ve-art-resort-podmoskovie-otdyh.jpg',
  },
  winter: {
    label: 'Зима в VE art resort',
    hero: 'https://veresort.ru/wp-content/uploads/2026/12/ve-art-resort-zima-noch-resepshn.webp',
  },
};

const body = document.body;
const hero = document.querySelector('[data-hero-image]');
const seasonLabel = document.querySelector('[data-season-label]');
const seasonButtons = [...document.querySelectorAll('[data-season]')];
const bookingForm = document.querySelector('.booking-form');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const carouselTrack = document.querySelector('[data-carousel-track]');
const carouselSlides = [...document.querySelectorAll('.reasons-slide')];
const carouselPrev = document.querySelector('[data-carousel-prev]');
const carouselNext = document.querySelector('[data-carousel-next]');
const carouselDots = document.querySelector('[data-carousel-dots]');

seasonalAssets.summer.hero = 'assets/summer-hero.jpg';

function setSeason(season) {
  const asset = seasonalAssets[season];
  if (!asset) return;

  body.classList.toggle('season-summer', season === 'summer');
  body.classList.toggle('season-winter', season === 'winter');
  if (seasonLabel) seasonLabel.textContent = asset.label;

  seasonButtons.forEach((button) => {
    const active = button.dataset.season === season;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

seasonButtons.forEach((button) => button.addEventListener('click', () => setSeason(button.dataset.season)));

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const bookingUrl = new URL(bookingForm.dataset.bookingUrl);
  const formData = new FormData(bookingForm);
  bookingUrl.searchParams.set('checkin', formData.get('checkin'));
  bookingUrl.searchParams.set('checkout', formData.get('checkout'));
  bookingUrl.searchParams.set('guests', formData.get('guests'));
  window.location.href = bookingUrl.toString();
});

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  const closeLabel = 'Закрыть меню';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Открыть меню' : closeLabel);
  nav?.classList.toggle('is-open', !isOpen);
});

let carouselIndex = 0;

function renderCarousel(index) {
  if (!carouselTrack || carouselSlides.length === 0) return;
  carouselIndex = (index + carouselSlides.length) % carouselSlides.length;
  carouselTrack.style.transform = `translateX(-${carouselIndex * 100}%)`;
  carouselSlides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === carouselIndex));
  [...(carouselDots?.children ?? [])].forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === carouselIndex);
    dot.setAttribute('aria-current', dotIndex === carouselIndex ? 'true' : 'false');
  });
}

if (carouselDots && carouselSlides.length > 0) {
  carouselSlides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Открыть слайд ${index + 1}`);
    dot.addEventListener('click', () => renderCarousel(index));
    carouselDots.append(dot);
  });
}

carouselPrev?.addEventListener('click', () => renderCarousel(carouselIndex - 1));
carouselNext?.addEventListener('click', () => renderCarousel(carouselIndex + 1));
renderCarousel(0);

setSeason('summer');

const currentPage = location.pathname.split('/').pop() || 'index.html';
const moreMenu = document.querySelector('.more-nav');
if (moreMenu) {
  moreMenu.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') moreMenu.open = true; });
  moreMenu.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') moreMenu.open = false; });
  document.addEventListener('click', event => { if (!moreMenu.contains(event.target)) moreMenu.open = false; });
  moreMenu.addEventListener('focusout', event => { if (!moreMenu.contains(event.relatedTarget)) moreMenu.open = false; });
}
document.querySelectorAll('.main-nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    nav?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('details[open]').forEach(item => item.removeAttribute('open'));
  }
});
const viewport = document.querySelector('.reasons-viewport');
let touchStart = null;
viewport?.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, {passive:true});
viewport?.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const delta = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(delta) > 50) renderCarousel(carouselIndex + (delta < 0 ? 1 : -1));
  touchStart = null;
}, {passive:true});
const scheme = document.querySelector('.territory-scheme');
if (scheme) {
  const openScheme = () => window.open(scheme.src, '_blank', 'noopener');
  scheme.addEventListener('click', openScheme);
  scheme.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openScheme(); } });
}
