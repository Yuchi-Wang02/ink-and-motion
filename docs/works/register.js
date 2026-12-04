(() => {
  const room = document.getElementById('two-ink-wheel');
  if (!room) return;
  const find = selector => room.querySelector(selector);
  const canvas = find('.register-pull');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const paper = find('.register-paper-action');
  const rest = find('.register-pinned-sheet');
  const travel = find('#register-travel');
  const play = find('.register-play');
  const label = find('.register-play-label');
  const stops = [...room.querySelectorAll('[data-register-pass]')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['Rust impression', 'Offset inks', 'Registered wheel'];
  const scenes = [
    'A wheel and fork printed in rust above a thin rail.',
    'The rust and blue-green wheel rims are slightly out of register.',
    'The colour fringes meet in a single dark rim around the same hub.'
  ];
  const clamp = value => Math.max(0, Math.min(2, value));
  const ease = value => value * value * (3 - 2 * value);
  const images = [];
  let position = 1;
  let frame = 0;
  let run = null;
  let paused = null;
  let drag = null;
  let consumedDrag = false;

  function load(src) {
    const img = new Image();
    img.src = src;
    return img.decode().then(() => img);
  }

  function proof(index, alpha = 1) {
    ctx.globalAlpha = alpha;
    if (index === 0 || index === 12) {
      ctx.drawImage(images[index === 0 ? 1 : 2], 0, 0, canvas.width, canvas.height);
    } else {
      ctx.drawImage(images[3], 0, (index - 1) * 336, 441, 336, 0, 0, canvas.width, canvas.height);
    }
  }

  function render(value) {
    position = clamp(value);
    const {width, height} = canvas;
    const nearest = Math.round(position);
    const atStop = Math.abs(nearest - position) < .00001;
    const description = atStop ? names[nearest] : position < 1 ? 'Applying blue-green ink' : 'Drawing the rims together';
    ctx.globalAlpha = 1;
    if (atStop) {
      ctx.drawImage(images[nearest], 0, 0, width, height);
    } else if (position < 1) {
      ctx.drawImage(images[0], 0, 0, width, height);
      // The second colour is drawn only behind the moving edge of the pull.
      const edge = -12 + (width + 24) * position;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let y = 0; y <= height; y += 4) {
        const tooth = Math.sin(y * .31) * 1.2 + Math.sin(y * .047) * 1.4;
        ctx.lineTo(edge + 8 * (y / height - .5) + tooth, y);
      }
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(images[1], 0, 0, width, height);
      ctx.restore();
    } else {
      // The eleven intermediate prints contract the measured 229 px rim to 206 px about x=219.5.
      const moment = (position - 1) * 12;
      const first = Math.floor(moment);
      proof(first);
      if (first < 12) proof(first + 1, moment - first);
      ctx.globalAlpha = 1;
    }
    travel.value = Math.round(position * 100);
    travel.setAttribute('aria-valuetext', description);
    rest.setAttribute('aria-label', atStop ? scenes[nearest] : description);
    stops.forEach((button, index) => button.setAttribute('aria-pressed', String(atStop && nearest === index)));
  }

  function updateControls() {
    play.dataset.playing = String(!!run);
    label.textContent = reduce.matches ? 'Next impression' : run ? 'Pause the press' : paused ? 'Resume the pull' : position === 2 ? 'Replay the press' : 'Run the press';
    paper.setAttribute('aria-label', run ? 'Pause the press on this impression' : 'Press the paper for the next impression, or drag to move through the inks');
  }

  function stop(remember = false) {
    cancelAnimationFrame(frame);
    paused = remember ? run : null;
    run = null;
    updateControls();
  }

  function animate(segments) {
    stop();
    run = {segments, elapsed: 0};
    resume();
  }

  function resume() {
    const motion = run;
    const start = performance.now() - motion.elapsed;
    const total = motion.segments.at(-1).ms;
    function tick(now) {
      motion.elapsed = Math.max(0, Math.min(total, now - start));
      if (motion.elapsed >= total) {
        render(motion.segments.at(-1).at);
        stop();
        return;
      }
      const next = motion.segments.findIndex(s => s.ms > motion.elapsed);
      const a = motion.segments[next - 1], b = motion.segments[next];
      const fraction = ease((motion.elapsed - a.ms) / (b.ms - a.ms));
      render(a.at + (b.at - a.at) * fraction);
      frame = requestAnimationFrame(tick);
    }
    updateControls();
    frame = requestAnimationFrame(tick);
  }

  function choose(pass) {
    stop();
    if (reduce.matches || pass === position) {
      render(pass);
      updateControls();
    } else {
      animate([{ms: 0, at: position}, {ms: 750 * Math.abs(pass - position), at: pass}]);
    }
  }

  function nextImpression() {
    choose(position >= 2 ? 0 : Math.floor(position + .00001) + 1);
  }

  function playSequence() {
    if (reduce.matches) return nextImpression();
    if (run) return stop(true);
    if (paused) {
      run = paused;
      paused = null;
      return resume();
    }
    render(0);
    animate([{ms: 0, at: 0}, {ms: 220, at: 0}, {ms: 1200, at: 1}, {ms: 1690, at: 1}, {ms: 2890, at: 2}]);
  }

  function scrub(value) {
    stop();
    render(reduce.matches ? Math.round(value) : value);
    updateControls();
  }

  function activate(loaded) {
    images.push(...loaded);
    canvas.hidden = false;
    paper.hidden = false;
    play.hidden = false;
    find('.register-track').hidden = false;
    render(1);
    updateControls();
    play.addEventListener('click', playSequence);
    stops.forEach((button, index) => button.addEventListener('click', () => choose(index)));
    travel.addEventListener('input', () => scrub(Number(travel.value) / 100));
    travel.addEventListener('keydown', event => {
      const dir = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1}[event.key];
      if (reduce.matches && dir) {
        event.preventDefault();
        scrub(clamp(Math.round(position) + dir));
      }
    });
    paper.addEventListener('click', event => {
      if (event.detail && consumedDrag) { consumedDrag = false; return; }
      if (run) stop(true);
      else nextImpression();
    });
    paper.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      consumedDrag = false;
      drag = {id: event.pointerId, x: event.clientX, y: event.clientY, initial: position, moved: false};
      paper.setPointerCapture(event.pointerId);
    });
    paper.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved && (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - drag.y))) return;
      drag.moved = true;
      scrub(clamp(drag.initial + 2 * dx / paper.clientWidth));
    });
    paper.addEventListener('pointerup', event => {
      if (!drag || event.pointerId !== drag.id) return;
      consumedDrag = drag.moved;
      drag = null;
    });
    function cancelDrag(event) {
      if (!drag || event.pointerId !== drag.id) return;
      if (drag.moved) scrub(drag.initial);
      drag = null;
    }
    paper.addEventListener('pointercancel', cancelDrag);
    paper.addEventListener('lostpointercapture', cancelDrag);
    reduce.addEventListener('change', () => {
      stop();
      if (reduce.matches) render(Math.round(position));
      updateControls();
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden && run) stop(true); });
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && run) stop(true);
    }).observe(room);
  }

  Promise.all([0, 1, 2].map(n => load(`media/demo-wheel-${n}.webp`)).concat(load('media/register-edition/registration-intervals.webp')))
    .then(activate).catch(() => { /* The offset print and original triptych link stay on the wall. */ });
})();
