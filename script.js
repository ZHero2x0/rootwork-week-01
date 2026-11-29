const navMenu = document.querySelector('#nav-menu');
const openNavBtn = document.querySelector('#hamburger-btn');
const closeNavBtn = document.querySelector('#close-nav-menu');

openNavBtn.addEventListener('click', () => {
  navMenu.classList.add('active');
  openNavBtn.setAttribute('aria-expanded', 'true');
});

closeNavBtn.addEventListener('click', () => {
  navMenu.classList.remove('active');
  openNavBtn.setAttribute('aria-expanded', 'false');
});
