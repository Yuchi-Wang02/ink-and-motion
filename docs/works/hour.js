(() => {
  const section = document.getElementById('paper-hour');
  const sheet = section.querySelector('.hour-sheet');
  const ear = section.querySelector('.hour-ear');
  const choices = [...section.querySelectorAll('[data-hour-choice]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hours = [
    {time:'3–4 pm', west:'+17', east:'+1'},
    {time:'4–5 pm', west:'+26', east:'−12'}
  ];
  let selected = 0;
  let drag = null;

  function setHour(index) {
    const hour = hours[index];
    selected = index;
    sheet.toggleAttribute('data-late', index === 1);
    for (const field of section.querySelectorAll('[data-pocket]')) field.textContent = hour[field.dataset.pocket];
    choices.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    ear.setAttribute('aria-label', 'Pull the tab to show ' + hours[1-index].time);
    ear.firstElementChild.textContent = index ? '←' : '→';
    section.querySelector('#hour-reading').textContent = hour.time + ' · 14th Street ' + hour.west + ' · 12th Street ' + hour.east;
    if (!motion.matches) {
      const pocket = sheet.querySelector('.hour-pocket');
      pocket.getAnimations().forEach(animation => animation.cancel());
      pocket.animate([{opacity:.35},{opacity:1}],{duration:180, easing:'ease-out'});
    }
  }
  function clearDrag() {
    drag = null;
    delete sheet.dataset.drag;
    sheet.style.removeProperty('--extension');
  }
  ear.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary || drag) return;
    drag = {id:event.pointerId, x:event.clientX, peak:0};
    ear.setPointerCapture(event.pointerId);
    sheet.dataset.drag = '';
  });
  ear.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    drag.peak = Math.max(drag.peak, Math.abs(dx));
    if (!motion.matches) {
      const distance = sheet.clientWidth * .1192;
      const stretch = (selected ? .22 : 0) + dx / distance;
      sheet.style.setProperty('--extension', String(Math.max(0, Math.min(.32, stretch))));
    }
  });
  ear.addEventListener('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const tapped = Math.max(drag.peak, Math.abs(dx)) < 6;
    if (tapped || dx * (selected ? -1 : 1) >= 12) setHour(1-selected);
    clearDrag();
  });
  for (const type of ['pointercancel','lostpointercapture']) ear.addEventListener(type, event => {
    if (drag?.id === event.pointerId) clearDrag();
  });
  ear.addEventListener('click', event => { if (event.detail === 0) setHour(1-selected); });
  choices.forEach((button,i) => button.addEventListener('click', () => setHour(i)));
})();
