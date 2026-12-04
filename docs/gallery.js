const filmLink = document.querySelectorAll('[data-film]');
const film = document.querySelector('#film-view');
if (film && typeof film.showModal === 'function') {
  const video = film.querySelector('video');
  const replay = film.querySelector('[data-replay]');
  let opener;
  for (const link of filmLink) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      replay.hidden = true;
      film.showModal();
      video.src = link.href;
      video.play().catch(() => { /* Native playback controls remain available. */ });
    });
  }
  film.querySelector('[data-close]').addEventListener('click', () => film.close());
  film.addEventListener('click', event => {
    if (event.target === film) {
      const box = film.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) film.close();
    }
  });
  video.addEventListener('ended', () => { replay.hidden = false; });
  video.addEventListener('playing', () => { replay.hidden = true; });
  replay.addEventListener('click', () => {
    video.currentTime = 0;
    video.play().catch(() => video.focus());
  });
  film.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    opener?.focus({preventScroll: true});
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) video.pause(); });
}

const nextLeaf = document.querySelector('[data-turn]');
if (nextLeaf) {
  let turning = false;
  nextLeaf.addEventListener('click', event => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (turning) return;
    turning = true;
    document.querySelector('.spread').classList.add('leaving');
    window.setTimeout(() => location.assign(nextLeaf.href), 510);
  });
  window.addEventListener('pageshow', () => {
    turning = false;
    document.querySelector('.spread').classList.remove('leaving');
  });
}

const strings = document.querySelector('.strings');
if (strings) {
  const frames = Array.from(strings.querySelectorAll('img'));
  const play = document.querySelector('[data-strings]');
  const together = document.querySelector('[data-together]');
  const status = document.querySelector('#string-state');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const durations = [520, 760, 1060];
  let frame = 0, mode = 'strip', timer, deadline, remaining;
  function paint() {
    const isStrip = mode === 'strip';
    strings.classList.toggle('playing', !isStrip);
    frames.forEach((img, i) => { img.hidden = !isStrip && i !== frame; });
    together.hidden = isStrip;
    if (reduce.matches) {
      play.textContent = isStrip ? 'Step through' : frame === 2 ? 'Start again' : 'Next impression';
    } else {
      play.textContent = {strip:'Play the three impressions',playing:'Pause',paused:'Resume',ended:'Replay'}[mode];
    }
  }
  function tick(ms) {
    deadline = performance.now() + ms;
    timer = window.setTimeout(() => {
      if (frame === 2) {
        mode = 'ended';
        status.textContent = 'The string is still.';
      } else {
        frame++;
        tick(durations[frame]);
      }
      paint();
    }, ms);
  }
  function pause() {
    if (mode !== 'playing') return;
    clearTimeout(timer);
    remaining = Math.max(1, deadline - performance.now());
    mode = 'paused';
    paint();
  }
  function reset() {
    clearTimeout(timer);
    mode = 'strip';
    frame = 0;
    status.textContent = '';
    paint();
  }
  play.addEventListener('click', () => {
    if (reduce.matches) {
      frame = mode === 'strip' ? 0 : (frame + 1) % frames.length;
      mode = 'paused';
      status.textContent = 'Impression ' + (frame + 1) + ' of 3';
    } else if (mode === 'playing') {
      pause();
      return;
    } else {
      if (mode !== 'paused') {
        frame = 0;
        remaining = durations[0];
      }
      mode = 'playing';
      tick(remaining);
    }
    paint();
  });
  together.addEventListener('click', () => { reset(); play.focus(); });
  reduce.addEventListener('change', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', reset);
  document.querySelector('.string-controls').hidden = false;
  paint();
}

// A normal link remains usable when a drawing is shared or opened in a new tab.
const back = document.querySelector('[data-return]');
if (back && document.referrer && history.length > 1) {
  const from = new URL(document.referrer);
  const base = new URL('../', location.href);
  const catalogue = new URL('open-air.html', location.href);
  if (from.origin === location.origin &&
      [base.pathname, base.pathname + 'index.html', catalogue.pathname].includes(from.pathname)) {
    const label = from.pathname === catalogue.pathname ? 'All nine works' : 'Back to gallery';
    back.textContent = '← ' + label;
    back.href = from.href;
    back.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.back();
    });
  }
}
