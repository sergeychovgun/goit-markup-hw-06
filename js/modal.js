// Modal functionality
const heroButton = document.querySelector('.hero-button');
const backdrop = document.querySelector('.backdrop');
const modalClose = document.querySelector('.modal-close');
const modalForm = document.querySelector('.modal-form');

// Open modal
if (heroButton) {
  heroButton.addEventListener('click', () => {
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
}

// Close modal
if (modalClose) {
  modalClose.addEventListener('click', () => {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  });
}

// Close modal on backdrop click
if (backdrop) {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  });
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }
});

// Form submit
if (modalForm) {
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(modalForm);
    const data = Object.fromEntries(formData);
    
    console.log('Form submitted:', data);
    
    // Close modal and reset form
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    modalForm.reset();
    
    // You can add your form submission logic here
    // For example, send data to server via fetch
  });
}

// Mobile menu functionality
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// Open mobile menu
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
}

// Close mobile menu
if (mobileMenuClose) {
  mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  });
}

// Close mobile menu on link click
mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  });
});

// Close mobile menu on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  }
});