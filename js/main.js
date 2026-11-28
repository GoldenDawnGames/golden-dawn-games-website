// Social profile URLs are intentionally left as # until the official profile links are confirmed.
document.querySelectorAll('.social-links a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});


// Reveal the header logo when its animated copy reaches the header position.
const gateIntro = document.querySelector('.gate-intro');
if (gateIntro) {
  const flyingLogo = gateIntro.querySelector('.intro-flying-logo');
  const openingPanel = gateIntro.querySelector('.gate-panel--top');
  const introPage = document.querySelector('.intro');

  if (flyingLogo && introPage) {
    flyingLogo.addEventListener('animationend', () => {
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
