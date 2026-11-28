// Social profile URLs are intentionally left as # until the official profile links are confirmed.
document.querySelectorAll('.social-links a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});


// Reveal the header logo after the studio-logo intro, then remove the X-door overlay.
const gateIntro = document.querySelector('.gate-intro');
if (gateIntro) {
  const introLogo = gateIntro.querySelector('.intro-flying-logo');
  const openingPanel = gateIntro.querySelector('.gate-panel--top');
  const introPage = document.querySelector('.intro');

  if (introLogo && introPage) {
    introLogo.addEventListener('animationend', () => {
      introPage.classList.add('logo-arrived');
    }, { once: true });
  }

  if (openingPanel) {
    openingPanel.addEventListener('animationend', () => {
      if (introPage) introPage.classList.add('logo-arrived');
      gateIntro.classList.add('is-finished');
      gateIntro.remove();
    }, { once: true });
  }
}


// Shared accessible mobile slide-out navigation.
(() => {
  const openButton = document.querySelector('[data-menu-open]');
  const menu = document.querySelector('.mobile-menu');
  const backdrop = document.querySelector('.mobile-menu-backdrop');
  if (!openButton || !menu || !backdrop) return;

  const closeButtons = document.querySelectorAll('[data-menu-close]');
  const setOpen = (open) => {
    document.body.classList.toggle('mobile-menu-open', open);
    openButton.setAttribute('aria-expanded', String(open));
    openButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    if (open) {
      const firstLink = menu.querySelector('a');
      if (firstLink) firstLink.focus();
    } else {
      openButton.focus();
    }
  };

  openButton.addEventListener('click', () => {
    setOpen(openButton.getAttribute('aria-expanded') !== 'true');
  });
  closeButtons.forEach((button) => button.addEventListener('click', () => setOpen(false)));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('mobile-menu-open')) {
      setOpen(false);
    }
  });
})();
