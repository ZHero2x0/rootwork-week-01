const navMenu = document.querySelector('#nav-menu');
const openNavBtn = document.querySelector('#hamburger-btn');
const closeNavBtn = document.querySelector('#close-nav-menu');

if (navMenu !== null && openNavBtn !== null && closeNavBtn !== null) {
  openNavBtn.addEventListener('click', () => {
    navMenu.classList.add('active');
    openNavBtn.setAttribute('aria-expanded', 'true');
    closeNavBtn.focus();
  });

  closeNavBtn.addEventListener('click', () => {
    navMenu.classList.remove('active');
    openNavBtn.setAttribute('aria-expanded', 'false');
    openNavBtn.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      openNavBtn.setAttribute('aria-expanded', 'false');
      openNavBtn.focus();
    }
  });
}
