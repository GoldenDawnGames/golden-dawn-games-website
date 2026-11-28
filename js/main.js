// Social profile URLs are intentionally left as # until the official profile links are confirmed.
document.querySelectorAll('.social-links a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});


// Reveal the real header logo as the X-shaped black doors finish opening.
const gateIntro = document.querySelector('.gate-intro');
if (gateIntro) {
  const openingPanel = gateIntro.querySelector('.gate-panel--top');
  const introPage = document.querySelector('.intro');

  if (openingPanel) {
    openingPanel.addEventListener('animationend', () => {
      if (introPage) introPage.classList.add('logo-arrived');
      gateIntro.classList.add('is-finished');
      gateIntro.remove();
    }, { once: true });
  }
}
