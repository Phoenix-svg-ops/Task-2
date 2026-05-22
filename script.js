const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (value) => value.trim().length >= 2,
      message: 'Name must be at least 2 characters.'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      message: 'Enter a valid email address.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) => value.trim().length >= 10,
      message: 'Message must be at least 10 characters.'
    }
  };

  const success = document.getElementById('formSuccess');

  const validateField = ({ input, error, validate, message }) => {
    const ok = validate(input.value);
    error.textContent = ok ? '' : message;
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };

  Object.values(fields).forEach((field) => {
    field.input?.addEventListener('input', () => validateField(field));
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const allValid = Object.values(fields).map(validateField).every(Boolean);

    if (!allValid) {
      if (success) success.textContent = '';
      return;
    }

    contactForm.reset();
    Object.values(fields).forEach(({ error, input }) => {
      error.textContent = '';
      input.setAttribute('aria-invalid', 'false');
    });

    if (success) success.textContent = 'Thanks. Your message has been validated and sent.';
  });
}
