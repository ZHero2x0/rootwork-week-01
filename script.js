const navMenu = document.querySelector('#nav-menu');
const openNavBtn = dutocument.querySelector('#hamburger-btn');
const closeNavBtn = document.querySelector('#close-nav-menu');
const contactForm = document.querySelector('.contactform');

const nameInput = document.querySelector('#name');
const nameErrorMsg = document.querySelector('#name-error');

const emailInput = document.querySelector('#email');
const emailErrorMsg = document.querySelector('#email-error');

const messageInput = document.querySelector('#send-a-message');
const messageErrorMsg = document.querySelector('#message-error');

const successMsg = document.querySelector('#success-message');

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
  messageErrorMsg !== null &&
  successMsg !== null
) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;

    nameErrorMsg.textContent = '';
    nameErrorMsg.classList.remove('errorMsg');
    nameErrorMsg.hidden = true;
    emailErrorMsg.textContent = '';
    emailErrorMsg.classList.remove('errorMsg');
    emailErrorMsg.hidden = true;
    messageErrorMsg.textContent = '';
    messageErrorMsg.classList.remove('errorMsg');
    messageErrorMsg.hidden = true;
    successMsg.textContent = '';
    successMsg.classList.remove('success-msg');
    successMsg.hidden = true;

    if (nameInput.value.trim() === '') {
      nameErrorMsg.textContent = 'Please enter your name.';
      nameErrorMsg.classList.add('errorMsg');
      nameErrorMsg.hidden = false;
      isFormValid = false;
    }

    if (emailInput.value.trim() === '' || emailInput.validity.typeMismatch) {
      emailErrorMsg.textContent = 'Please enter a valid email address.';
      emailErrorMsg.classList.add('errorMsg');
      emailErrorMsg.hidden = false;
      isFormValid = false;
    }

    if (messageInput.value.trim() === '') {
      messageErrorMsg.textContent = 'Please enter a message.';
      messageErrorMsg.classList.add('errorMsg');
      messageErrorMsg.hidden = false;
      isFormValid = false;
    }

    if (isFormValid === true) {
      successMsg.textContent = 'Demo Success Message!!!';
      successMsg.classList.add('success-msg');
      successMsg.hidden = false;
      nameInput.value = '';
      emailInput.value = '';
      messageInput.value = '';
    }
  });

  contactForm.addEventListener('input', (event) => {
    if (event.target === nameInput) {
      nameErrorMsg.textContent = '';
      nameErrorMsg.classList.remove('errorMsg');
      nameErrorMsg.hidden = true;
    } else if (event.target === emailInput) {
      emailErrorMsg.textContent = '';
      emailErrorMsg.classList.remove('errorMsg');
      emailErrorMsg.hidden = true;
    }
    if (event.target === messageInput) {
      messageErrorMsg.textContent = '';
      messageErrorMsg.classList.remove('errorMsg');
      messageErrorMsg.hidden = true;
    }

    successMsg.textContent = '';
    successMsg.classList.remove('success-msg');
    successMsg.hidden = true;
  });
}
