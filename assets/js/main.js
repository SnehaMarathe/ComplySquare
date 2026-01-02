// ComplySquare – small UX helpers

// Mobile menu
const menuBtn = document.querySelector('[data-menu-btn]');
const mobileNav = document.querySelector('[data-mobile-nav]');

if (menuBtn && mobileNav) {
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Active nav highlighting
const currentPath = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('a[data-nav]').forEach(a => {
  const href = (a.getAttribute('href') || '').split('/').pop();
  if (href === currentPath) a.classList.add('active');
});

// FAQ accordion
document.querySelectorAll('[data-faq]').forEach(item => {
  const q = item.querySelector('[data-faq-q]');
  if (!q) return;
  q.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

// Simple form behavior (demo)
document.querySelectorAll('form[data-demo-form]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thanks! We’ll contact you shortly.');
    form.reset();
  });
});
