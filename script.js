const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
siteNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  siteNav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const slides = [...document.querySelectorAll('.project-slide')];
const dots = [...document.querySelectorAll('.dot')];
let currentSlide = 0;
function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentSlide));
}
document.querySelector('.prev')?.addEventListener('click', () => showSlide(currentSlide - 1));
document.querySelector('.next')?.addEventListener('click', () => showSlide(currentSlide + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-status').textContent = 'Danke – deine Nachricht ist vorbereitet. Verbinde das Formular noch mit deinem Maildienst.';
});