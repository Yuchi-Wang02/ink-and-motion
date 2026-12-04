'use strict';

const plate = (file, title, alt, medium = '') => ({
  src: 'media/plates/' + file + '.webp', title, alt, medium
});
const prints = {
  water: plate('water', 'Wheel into water', 'A vermilion rim meets concentric ripples in lavender water, with a tiny dome on the far bank.'),
  ribbon: {src:'media/demo-selected.webp', title:'The lifting shore', alt:'The pink edge of a lake lifts into a large curl carrying a tiny red cyclist.'},
  petal: plate('petal', 'Petal at the fold', 'A small blossom grows beside a triangular fold in the pink lakeside path. A cyclist rides beyond it.'),
  weave: plate('weave', 'Woven crossing', 'A dark cyclist rides along a pale diagonal woven through a deep blue textile.', 'Textile study'),
  cut: plate('cut', 'The cut-paper bend', 'A vermilion cyclist follows the yellow curve around a flat blue field.', 'Cut-paper study'),
  line: plate('line', 'One fine line', 'A slender pen line crosses an almost-white page from the distant memorial to the bicycle.', 'Pen study'),
  shadow: plate('shadow', 'Tree shadow', 'A tiny red cyclist travels beside a sweeping shadow of lavender branches.', 'Shadow study'),
  dusk: plate('dusk', 'Saddle at dusk', 'A bicycle saddle breaks the lower-right corner of a blue lake. A pale strip of shore separates it from indigo sky.'),
  wire: plate('wire', 'Wire at the shore', 'A dark wire basket rises over the blue water beneath the pale shoreline.'),
  cutout: plate('cutout', 'The missing bicycle', 'The bare paper forms the wheels and frame of a bicycle inside a dark ink field, above tiny docks and a red person.'),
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
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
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
