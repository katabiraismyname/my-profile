// Dark mode is optional and only changes the current page view.
const themeButton = document.getElementById('theme-toggle');
if (themeButton) {
  themeButton.hidden = false;
  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    themeButton.setAttribute('aria-pressed', String(isDark));
    themeButton.textContent = isDark ? 'Light mode' : 'Dark mode';
  });
}

// This form is a learning demo. It never sends or stores a visitor's message.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.querySelector('button[type="submit"]').disabled = false;
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.getElementById('form-status');
    const name = document.getElementById('name');
    const message = document.getElementById('message');
    if (!name.value.trim() || !message.value.trim()) {
      status.textContent = 'Please enter a name and message using more than spaces.';
      (!name.value.trim() ? name : message).focus();
      return;
    }
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    status.textContent = 'Your details look valid. This is a demo, so nothing was sent or saved.';
  });
}
