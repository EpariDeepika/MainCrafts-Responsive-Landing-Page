const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const servicesToggle = document.getElementById('servicesToggle');
const dropdown = servicesToggle.closest('.dropdown');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('show');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

servicesToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  const isOpen = dropdown.classList.toggle('open');
  servicesToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (event) => {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove('open');
    servicesToggle.setAttribute('aria-expanded', 'false');
  }
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    dropdown.classList.remove('open');
    servicesToggle.setAttribute('aria-expanded', 'false');
  });
});
