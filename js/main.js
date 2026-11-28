// Social profile URLs are intentionally left as # until the official profile links are confirmed.
document.querySelectorAll('.social-links a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});


// Remove the diagonal gate overlay once the intro reveal has completed.
const gateIntro = document.querySelector('.gate-intro');
if (gateIntro) {
  const openingPanel = gateIntro.querySelector('.gate-panel--top');
  if (openingPanel) {
    openingPanel.addEventListener('animationend', () => {
      gateIntro.classList.add('is-finished');
      gateIntro.remove();
    }, { once: true });
  }
}
