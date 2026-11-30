// Слайдер на первом экране
const slides = document.querySelectorAll('.hero-slide');
const dotsBox = document.getElementById('heroDots');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => show(i));
  dotsBox.appendChild(dot);
});

function show(i) {
  slides[current].classList.remove('active');
  dotsBox.children[current].classList.remove('active');
  current = i;
  slides[current].classList.add('active');
  dotsBox.children[current].classList.add('active');
}

setInterval(() => show((current + 1) % slides.length), 5000);

// Тёмная шапка при прокрутке
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));