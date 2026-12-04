(() => {
  const button = document.getElementById('dock-loupe');
  if (!button) return;
  const proof = button.closest('.dock-proof');
  const spread = document.getElementById('dock-spread');
  const action = button.querySelector('.dock-action');
  const wholePrint = spread.getAttribute('aria-label');
  const lockDetails = 'At the same magnification, the red catch meets the lock on the left. On the right a wide strip of unprinted paper separates the two fittings.';

  button.hidden = false;
  button.addEventListener('click', () => {
    const detail = proof.toggleAttribute('data-detail');
    button.setAttribute('aria-expanded', String(detail));
    action.textContent = detail ? 'Return to the spread' : 'Compare the locks';
    spread.setAttribute('aria-label', detail ? lockDetails : wholePrint);
  });
})();
