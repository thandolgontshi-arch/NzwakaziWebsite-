const yearEl = document.getElementById('year');
const nav = document.querySelector('.nav');
const burger = document.querySelector('.nav-burger');
const mobilePanel = document.querySelector('.mobile-panel');
const closeBtn = document.querySelector('.close-btn');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (nav) {
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

if (burger && mobilePanel) {
  burger.addEventListener('click', () => {
    mobilePanel.classList.add('open');
  });

  closeBtn?.addEventListener('click', () => {
    mobilePanel.classList.remove('open');
  });

  mobilePanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobilePanel.classList.remove('open'));
  });
}
