/**
 * Leads2Cap â€” Navigation & Mobile Menu Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');

  if (!toggleBtn || !navMenu) return;

  const setMenuOpen = (open) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('is-open', open);
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  // Close on Escape and return focus to toggle button
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  // Close when a navigation link is activated
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close when clicking outside the header navigation
  document.addEventListener('click', (event) => {
    if (
      toggleBtn.getAttribute('aria-expanded') === 'true' &&
      !navMenu.contains(event.target) &&
      !toggleBtn.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
});
