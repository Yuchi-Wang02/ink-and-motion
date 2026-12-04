(() => {
  const room = document.getElementById('shadow-passage');
  if (!room) return;
  const stage = room.querySelector('.shadow-stage');
  const sheet = room.querySelector('.shadow-sheet');
  const ground = room.querySelector('.shadow-ground');
  const original = room.querySelector('.shadow-impression');
  const pull = room.querySelector('.shadow-pull');
  const toggle = room.querySelector('.shadow-toggle');
  const status = room.querySelector('.shadow-status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = value => Math.min(1, Math.max(0, value));
  let progress = 0;
  let target = 0;
  let animation;
  let gesture;
  let ignoreDragClick = false;
  let artWidth, stageWidth, artOffset;

  function draw(value) {
    progress = clamp(value);
    const bend = Math.sin(progress * Math.PI);
    const top = 1 - progress + .10 * bend;
    const bottom = 1 - progress - .065 * bend;
    const slope = (bottom - top) * 1376 / 768;
    const percent = value => (value * 100).toFixed(3) + '%';
    sheet.style.setProperty('--fold-top', percent(top));
    sheet.style.setProperty('--fold-bottom', percent(bottom));
    sheet.style.setProperty('--roll', percent(.112 * bend));
    sheet.style.setProperty('--reverse-at', percent(2 * top));
    sheet.style.setProperty('--reverse-lean', 2 * slope);
    sheet.style.setProperty('--curl-angle', Math.atan(slope) + 'rad');
    const ear = artOffset + artWidth * (top + (bottom - top) * .79);
    stage.style.setProperty('--ear', Math.min(stageWidth - 22, Math.max(22, ear)) + 'px');
    room.toggleAttribute('data-turning', progress > 0);
    room.toggleAttribute('data-uncovered', progress === 1);
  }

  function measure() {
    const stageRect = stage.getBoundingClientRect();
    const artRect = sheet.getBoundingClientRect();
    artWidth = artRect.width;
    stageWidth = stageRect.width;
    artOffset = artRect.left - stageRect.left;
    draw(progress);
  }

  function settle(open) {
    target = open ? 1 : 0;
    const label = open ? 'Lay the tracing back' : 'Lift the tracing';
    pull.setAttribute('aria-pressed', String(open));
    toggle.setAttribute('aria-pressed', String(open));
    pull.setAttribute('aria-label', label);
    toggle.textContent = label;
    cancelAnimationFrame(animation);
    const start = progress;
    const started = performance.now();
    const duration = 1150 * Math.sqrt(Math.abs(target - start));
    function finish() {
      draw(target);
      ground.setAttribute('aria-hidden', String(!open));
      original.setAttribute('aria-hidden', String(open));
      status.textContent = open ? 'The tracing is lifted. The rider, four docks and fallen petals remain on the street.' : 'The branching shadow meets the rider again.';
    }
    if (reduced.matches || duration < 1) { finish(); return; }
    function tick(now) {
      const t = clamp((now - started) / duration);
      if (t === 1) { finish(); return; }
      draw(start + (target - start) * (t*t*(3 - 2*t)));
      animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  }

  function cancelGesture() {
    if (!gesture) return;
    const { home, id } = gesture;
    gesture = null;
    if (pull.hasPointerCapture(id)) pull.releasePointerCapture(id);
    settle(home);
  }
  pull.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(animation);
    ignoreDragClick = false;
    gesture = { id: event.pointerId, home: target, start: progress, x: event.clientX, moved: false };
    pull.setPointerCapture(event.pointerId);
  });
  function readDrag(event) {
    const delta = (gesture.x - event.clientX) / stageWidth;
    if (Math.abs(gesture.x - event.clientX) > 6) gesture.moved = true;
    const next = clamp(gesture.start + delta);
    if (gesture.moved && !reduced.matches) draw(next);
    return next;
  }
  pull.addEventListener('pointermove', event => {
    if (gesture?.id === event.pointerId) readDrag(event);
  });
  pull.addEventListener('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const next = readDrag(event);
    const { moved, home, x } = gesture;
    gesture = null;
    pull.releasePointerCapture(event.pointerId);
    if (!moved) return;
    ignoreDragClick = true;
    const returned = Math.abs(x - event.clientX) <= 6;
    settle(returned ? home : next >= .5);
  });
  pull.addEventListener('pointercancel', cancelGesture);
  pull.addEventListener('lostpointercapture', cancelGesture);
  pull.addEventListener('click', event => {
    if (ignoreDragClick && event.detail) { ignoreDragClick = false; return; }
    settle(!target);
  });
  toggle.addEventListener('click', () => settle(!target));
  reduced.addEventListener('change', () => settle(Boolean(target)));

  Promise.all([...sheet.querySelectorAll('img')].map(image => image.decode())).then(() => {
    ground.alt = 'A tiny red rider, four grey docks and scattered petals on the open cream-coloured street.';
    measure();
    new ResizeObserver(measure).observe(stage);
    toggle.hidden = pull.hidden = false;
  }).catch(() => { /* The complete print and its link remain available. */ });
})();
