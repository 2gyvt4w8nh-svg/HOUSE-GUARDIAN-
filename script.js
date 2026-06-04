const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const mobileButton = document.getElementById('mobileMenuButton');
const nav = document.querySelector('.site-nav');

mobileButton.addEventListener('click', () => {
  nav.classList.toggle('nav-open');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fullName = form.fullName.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;
  const message = form.message.value.trim();

  if (!fullName || !email || !phone || !service || !message) {
    status.textContent = 'Please complete all fields before submitting.';
    status.style.color = '#b00020';
    return;
  }

  status.textContent = 'Thanks! Your quote request was received. We will contact you soon.';
  status.style.color = '#1a73e8';
  form.reset();
});
