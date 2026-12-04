'use strict';

const plate = (file, title, alt, medium = '') => ({
  src: 'media/plates/' + file + '.webp', title, alt, medium
});
const prints = {
  water: plate('water', 'Wheel into water', 'A vermilion rim meets concentric ripples in lavender water, with a tiny dome on the far bank.'),
  register: plate('register', 'Two inks, one wheel', 'Three impressions of one wheel on cream paper: rust, an offset teal rim, then the dark registered wheel.'),
  hands: plate('hands', 'Two gestures', 'A rust bicycle meets its lock on the left. On the right a strip of bare paper separates the blue bicycle from its dock.'),
  shadow: plate('shadow', 'Through the shade', 'A little red rider appears beside the branching lilac shadow. Four dark docks stand across the paper.', 'Shadow study'),
  ribbon: {src:'media/demo-selected.webp', title:'The lifting shore', alt:'The pink edge of a lake lifts into a large curl carrying a tiny red cyclist.'},
  petal: plate('petal', 'Petal at the fold', 'A small blossom grows beside a triangular fold in the pink lakeside path. A cyclist rides beyond it.'),
  weave: plate('weave', 'Woven crossing', 'A dark cyclist rides along a pale diagonal woven through a deep blue textile.', 'Textile study'),
  cut: plate('cut', 'The cut-paper bend', 'A vermilion cyclist follows the yellow curve around a flat blue field.', 'Cut-paper study'),
  line: plate('line', 'One fine line', 'A slender pen line crosses an almost-white page from the distant memorial to the bicycle.', 'Pen study'),
  fold: plate('fold', 'Turn one hour', 'A paper theatre holds the same two stations at different hours, with a pull-tab on the right.'),
  weekends: plate('weekends', 'Three weekends', 'Three sprigs of different colors show through the tracing paper.'),
  dividers: plate('dividers', 'Between two stations', 'The points of brass dividers stand over the two ends of a printed street.'),
  bell: plate('bell', 'The sound of a bell', 'Little paper birds open along the diagonal leading away from a green bicycle bell.'),
  dusk: plate('dusk', 'Saddle at dusk', 'A bicycle saddle breaks the lower-right corner of a blue lake. A pale strip of shore separates it from indigo sky.'),
  wire: plate('wire', 'Wire at the shore', 'A dark wire basket rises over the blue water beneath the pale shoreline.'),
  cutout: plate('cutout', 'The missing bicycle', 'The bare paper forms the wheels and frame of a bicycle inside a dark ink field, above tiny docks and a red person.'),
  docks: plate('docks', 'Along the docks', 'A row of empty docking posts recedes along the edge of the lake. A pointing hand enters at the left.'),
  beam: plate('beam', 'Lamplight', 'A pale beam crosses the dark ink and picks out the missing bicycle underneath it.')
};
const order = Object.keys(prints);
const dialog = document.getElementById('print-dialog');
const fullPrint = document.getElementById('full-print');
const materialLink = document.getElementById('material-print');
const materialCaption = document.getElementById('material-caption-link');
let currentIndex = 0;
let opener = null;

function selectMaterial(button) {
  const key = button.dataset.material;
  const work = prints[key];
  document.querySelectorAll('[data-material]').forEach(other => {
    other.setAttribute('aria-pressed', String(other === button));
  });
  for (const link of [materialLink, materialCaption]) {
    link.dataset.print = key;
    link.href = work.src;
    link.setAttribute('aria-label', 'View ' + work.title + ' in full');
  }
  const image = document.getElementById('material-image');
  image.alt = work.alt;
  image.src = work.src;
  document.getElementById('material-name').textContent = work.title;
  document.getElementById('material-medium').textContent = work.medium;
}
document.querySelector('.material-picks').addEventListener('click', event => {
  const button = event.target.closest('[data-material]');
  if (button) selectMaterial(button);
});

const reveal = document.getElementById('horizon-reveal');
function setSeam() {
  const value = Number(reveal.value);
  document.getElementById('horizon').style.setProperty('--seam', value + '%');
  reveal.setAttribute('aria-valuetext', value + '% saddle, ' + (100 - value) + '% basket');
}
reveal.addEventListener('input', setSeam);
setSeam();

function showPrint(index) {
  currentIndex = (index + order.length) % order.length;
  const work = prints[order[currentIndex]];
  fullPrint.alt = work.alt;
  fullPrint.src = work.src;
  document.getElementById('dialog-title').textContent = work.title;
  document.getElementById('print-count').textContent = (currentIndex + 1) + ' / ' + order.length;
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-print]');
  if (!link || !Object.hasOwn(prints, link.dataset.print) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
  event.preventDefault();
  opener = link;
  showPrint(order.indexOf(link.dataset.print));
  dialog.showModal();
  document.body.classList.add('viewing');
  document.getElementById('close-print').focus({preventScroll:true});
});
document.getElementById('previous-print').addEventListener('click', () => showPrint(currentIndex - 1));
document.getElementById('next-print').addEventListener('click', () => showPrint(currentIndex + 1));
document.getElementById('close-print').addEventListener('click', () => dialog.close());
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPrint(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('viewing');
  if (opener?.isConnected) opener.focus({preventScroll:true});
});

const absenceChoices = document.querySelector('.empty-choices');
absenceChoices.addEventListener('click', event => {
  const button = event.target.closest('[data-absence]');
  if (!button) return;
  const key = button.dataset.absence;
  const work = prints[key];
  const link = document.querySelector('.last-work .print-link');
  const caption = document.querySelector('#last-caption');
  for (const target of [link,caption]) {
    target.href = work.src;
    target.dataset.print = key;
  }
  link.setAttribute('aria-label','View ' + work.title + ' in full');
  link.firstElementChild.src = work.src;
  link.firstElementChild.alt = work.alt;
  caption.textContent = button.textContent;
  for (const choice of absenceChoices.querySelectorAll('button')) {
    choice.setAttribute('aria-pressed',String(choice === button));
  }
});

const screening = document.getElementById('motion-film');
function openAddressedFilm() {
  if (location.hash === '#motion-film') screening.open = true;
}
openAddressedFilm();
window.addEventListener('hashchange', openAddressedFilm);
screening.addEventListener('toggle', () => {
  if (!screening.open) screening.querySelector('video').pause();
});
