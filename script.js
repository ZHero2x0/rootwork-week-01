const navMenu = document.querySelector('#nav-menu');
const openNavBtn = document.querySelector('#hamburger-btn');
const closeNavBtn = document.querySelector('#close-nav-menu');
const contactForm = document.querySelector('.contactform');

const nameInput = document.querySelector('#name');
const nameErrorMsg = document.querySelector('#name-error');

const emailInput = document.querySelector('#email');
const emailErrorMsg = document.querySelector('#email-error');

const messageInput = document.querySelector('#send-a-message');
const messageErrorMsg = document.querySelector('#message-error');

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

if (
  contactForm !== null &&
  nameInput !== null &&
  nameErrorMsg !== null &&
  emailInput !== null &&
  emailErrorMsg !== null &&
  messageInput !== null &&
  messageErrorMsg !== null
) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    nameErrorMsg.textContent = '';
    nameErrorMsg.classList.add('no-error-message');
    emailErrorMsg.textContent = '';
    emailErrorMsg.classList.add('no-error-message');
    messageErrorMsg.textContent = '';
    messageErrorMsg.classList.add('no-error-message');

    if (nameInput.value.trim() === '') {
      nameErrorMsg.textContent = 'Please enter your name.';
      nameErrorMsg.classList.add('errorMsg');
    }

    if (emailInput.value.trim() === '' || emailInput.validity.typeMismatch) {
      emailErrorMsg.textContent = 'Please enter a valid email address.';
      emailErrorMsg.classList.add('errorMsg');
    }

    if (messageInput.value.trim() === '') {
      messageErrorMsg.textContent = 'Please enter a message.';
      messageErrorMsg.classList.add('errorMsg');
    }
  });
}
