// Bring the six-second cut to the reader once. The neighboring triptych stays in place.
const film = document.querySelector('.film-leaf video');
if (film && 'IntersectionObserver' in window) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let hasPlayed = false;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < 0.6) {
      film.pause();
      return;
    }
    if (!hasPlayed && !document.hidden && !reducedMotion.matches && !navigator.connection?.saveData) {
      hasPlayed = true;
      film.play().catch(() => { /* Native controls still work if autoplay is unavailable. */ });
    }
  }, {threshold: [0, 0.6]});
  observer.observe(film);
  film.addEventListener('play', () => { hasPlayed = true; });
  reducedMotion.addEventListener('change', event => { if (event.matches) film.pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) film.pause(); });
  window.addEventListener('pagehide', () => film.pause());
}
