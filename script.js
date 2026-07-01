const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

const quoteForm = document.querySelector('#quote-form');

quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!quoteForm.reportValidity()) return;

  const data = new FormData(quoteForm);
  const name = data.get('name');
  const city = data.get('city');
  const service = data.get('service');
  const message = `Hi Gray's Lawn Care! My name is ${name}. I'm in ${city} and I'd like a free estimate for ${service}.`;
  const isAppleDevice = /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent);
  const separator = isAppleDevice ? '&' : '?';
  window.location.href = `sms:+18703297855${separator}body=${encodeURIComponent(message)}`;
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
