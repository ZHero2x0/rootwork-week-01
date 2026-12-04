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

const chatappBtn = document.getElementById('chatapp-btn');
const purrfectBtn = document.getElementById('purrfect-btn');
const oddrunsBtn = document.getElementById('oddruns-btn');
const dialogModal = document.getElementById('project-dialog');
const closeDialogBtn = document.getElementById('close-dialog-btn');
const dialogHeading = document.getElementById('dialog-heading');
const dialogImageAnchor = document.getElementById('project-preview-dialog');
const dialogImage = document.getElementById('project-preview-image');
const dialogProjectDesc = document.getElementById('project-description');
const dialogGithubLink = document.getElementById('project-github-link');
const techList = document.getElementById('tech-list');

closeDialogBtn.addEventListener('click', () => {
  dialogModal.close();
});

dialogModal.addEventListener('click', (e) => {
  const rect = dialogModal.getBoundingClientRect();
  const clickedOutside =
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom;

  if (clickedOutside) {
    dialogModal.close();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    dialogModal.close();
  }
});

function displayProject(key) {
  const project = projectData[key];
  dialogHeading.textContent = project.title;
  dialogImageAnchor.href = project.live;
  dialogImage.src = project.image;
  dialogGithubLink.href = project.github;
  dialogProjectDesc.textContent = project.description;
  displayIcons(project.technologies);
  dialogModal.showModal();
}

function displayIcons(technologies) {
  techList.replaceChildren();

  technologies.forEach((tech) => {
    const listItem = document.createElement('li');
    const icon = document.createElement('i');
    const techName = document.createElement('p');

    icon.className = tech.icon;
    icon.setAttribute('aria-hidden', 'true');
    techName.textContent = tech.name;

    listItem.append(icon, techName);
    techList.append(listItem);
    listItem.classList.add('tech-listItems');
    techName.classList.add('tech-name-size');
  });
}

chatappBtn.addEventListener('click', () => {
  displayProject('chatapp');
});

purrfectBtn.addEventListener('click', () => {
  displayProject('purrfect');
});

oddrunsBtn.addEventListener('click', () => {
  displayProject('oddruns');
});

const projectData = {
  chatapp: {
    title: 'Chat App',
    description:
      'A chat interface concept for a dog-walking service, allowing customers to discuss bookings, share photos, and choose from available walking packages.',
    image: './assets/chat-app-preview.png',
    technologies: [
      {
        name: 'HTML5',
        icon: 'devicon-html5-plain colored',
      },
      {
        name: 'CSS3',
        icon: 'devicon-css3-plain colored',
      },
    ],
    github: 'https://github.com/ZHero2x0/chat-app-CSS-illustration',
    live: 'https://zhero2x0.github.io/chat-app-CSS-illustration/',
  },
  purrfect: {
    title: 'Purrfect Match',
    description:
      'A playful landing page introducing a fictional dating app built around the idea of matching humans with feline companions.',
    image: './assets/purrfect-preview.png',
    technologies: [
      {
        name: 'HTML5',
        icon: 'devicon-html5-plain colored',
      },
      {
        name: 'CSS3',
        icon: 'devicon-css3-plain colored',
      },
    ],
    github: 'https://github.com/ZHero2x0/Purrfect-Match',
    live: 'https://zhero2x0.github.io/Purrfect-Match/',
  },
  oddruns: {
    title: 'OddRuns',
    description:
      'A task marketplace that connects people who need errands or odd jobs done with local helpers offering their skills and services.',
    image: './assets/oddruns-preview.png',
    technologies: [
      {
        name: 'HTML5',
        icon: 'devicon-html5-plain colored',
      },
      {
        name: 'CSS3',
        icon: 'devicon-css3-plain colored',
      },
      {
        name: 'JavaScript',
        icon: 'devicon-javascript-plain colored',
      },
    ],
    github: 'https://github.com/Aceaxel1/OddRuns',
    live: 'https://oddruns.com/',
  },
};
