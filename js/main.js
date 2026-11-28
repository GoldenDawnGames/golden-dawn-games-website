// Social profile URLs are intentionally left as # until the official profile links are confirmed.
document.querySelectorAll('.social-links a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});
