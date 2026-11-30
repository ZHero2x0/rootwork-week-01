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

const successMsg = document.querySelector('#success-message');

const themeToggle = document.getElementById('dark-mode-toggle');

const mobilenav = window.matchMedia('(max-width: 768px)');

function updateNavInert() {
  navMenu.inert = mobilenav.matches && !navMenu.classList.contains('active');
}

function closeNav(restoreFocus = false) {
  navMenu.classList.remove('active');
  updateNavInert();
  openNavBtn.setAttribute('aria-expanded', 'false');
  openNavBtn.focus();

  if (restoreFocus) {
    openNavBtn.focus();
  }
}

if (navMenu !== null && openNavBtn !== null && closeNavBtn !== null) {
  updateNavInert();

  mobilenav.addEventListener('change', updateNavInert);

  openNavBtn.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      closeNav();
    } else {
      navMenu.classList.add('active');
      updateNavInert();
      openNavBtn.setAttribute('aria-expanded', 'true');
      closeNavBtn.focus();
    }
  });

  closeNavBtn.addEventListener('click', () => {
    closeNav();
  });

  navMenu.addEventListener('click', (event) => {
    const link = event.target.closest('a');

    if (link !== null && mobilenav.matches) {
      closeNav();
    }
  });

  document.addEventListener('click', (e) => {
    if (
      mobilenav.matches &&
      navMenu.classList.contains('active') &&
      !navMenu.contains(e.target) &&
      !openNavBtn.contains(e.target)
    ) {
      closeNav();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
      closeNav();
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

if (themeToggle !== null) {
  themeToggle.addEventListener('click', () => {
    let darkMode = document.documentElement.getAttribute('data-theme');

    if (darkMode === 'dark') {
      document.documentElement.removeAttribute('data-theme');
      themeToggle.setAttribute('aria-pressed', 'false');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggle.setAttribute('aria-pressed', 'true');
    }
  });
}
