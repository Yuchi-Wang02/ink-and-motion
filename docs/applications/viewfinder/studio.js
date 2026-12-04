const plate = document.querySelector('#plate');
const mount = document.querySelector('#mount');
const windowMark = document.querySelector('#window');
const cut = document.querySelector('#cut');
const context = cut.getContext('2d');
const form = document.querySelector('#tools');
const status = document.querySelector('#file-status');
const x = form.querySelector('#xpos');
const y = form.querySelector('#ypos');
const size = form.querySelector('#span');
const fileInput = form.querySelector('#upload');
const author = 'Ink & Motion · Gemini illustration under project art direction';
const subjects = {
  fish: {name:'At the fish counter', file:'fish-counter.webp', alt:plate.alt, position:[58,47,52], credit:author},
  steps: {name:'Under the steps', file:'../../media/open-air/steps.webp', alt:'A small cream dog sleeps in the indigo shadow of an ochre stair.', position:[72,66,41], credit:author}
};
let selected = subjects.fish, request = 0, held = null, imageURL = null;
const clamp = n => Math.max(0,Math.min(100,n));
function extent(){
  const w = plate.naturalWidth, h = plate.naturalHeight;
  const sw = Math.min(w,h*4/3)*size.value/100, sh = sw*3/4;
  return {left:(w-sw)*x.value/100, top:(h-sh)*y.value/100, sw,sh,w,h};
}
function paint(){
  if (!plate.complete || !plate.naturalWidth) return;
  const r = extent();
  Object.assign(windowMark.style,{left:100*r.left/r.w+'%',top:100*r.top/r.h+'%',width:100*r.sw/r.w+'%',height:100*r.sh/r.h+'%'});
  context.fillStyle='#faf7ee';context.fillRect(0,0,cut.width,cut.height);
  context.drawImage(plate,r.left,r.top,r.sw,r.sh,0,0,cut.width,cut.height);
  cut.setAttribute('aria-label','Detail of '+selected.name+', window size '+size.value+'%, position '+x.value+'% across and '+y.value+'% down.');
}
function reset(){
  [x.value,y.value,size.value]=selected.position;
  paint();
}
function syncRadio(){
  for(const radio of form.querySelectorAll('[name=subject]'))radio.checked=subjects[radio.value]===selected;
}
async function change(print,localURL=null){
  const previous=++request;
  const candidate=new Image();
  candidate.src=print.file;
  try {await candidate.decode();}
  catch {
    if(localURL) URL.revokeObjectURL(localURL);
    if(previous===request){status.textContent='This image could not be opened. Choose a JPEG, PNG or WebP.';syncRadio();}
    return;
  }
  if(previous!==request){if(localURL)URL.revokeObjectURL(localURL);return;}
  if(imageURL)URL.revokeObjectURL(imageURL);
  imageURL=localURL;selected=print;
  plate.src=print.file;plate.alt=print.alt;
  plate.width=candidate.naturalWidth;plate.height=candidate.naturalHeight;
  await plate.decode().catch(()=>{});
  if(previous!==request)return;
  status.textContent=localURL?'Your image is open in this browser.':'';
  document.querySelector('#subject').textContent=print.name;
  syncRadio();reset();windowMark.hidden=false;form.hidden=false;
}
for(const radio of form.querySelectorAll('[name=subject]')){
  radio.addEventListener('change',()=>change(subjects[radio.value]));
}
fileInput.addEventListener('change',()=>{
  const f=fileInput.files[0];fileInput.value='';if(!f)return;
  const localURL=URL.createObjectURL(f);
  change({name:f.name,alt:'Your source image: '+f.name,file:localURL,position:[50,50,50],credit:'Personal image · framed with Ink & Motion'},localURL);
});
function point(e){
  const d=mount.getBoundingClientRect();return {u:(e.clientX-d.left)/d.width,v:(e.clientY-d.top)/d.height};
}
function moveTo(p,hold){
 const r=extent(),w=r.sw/r.w,h=r.sh/r.h;
 x.value=w>=1?50:clamp((p.u-hold.u)/(1-w)*100);
 y.value=h>=1?50:clamp((p.v-hold.v)/(1-h)*100);
 paint();
}
mount.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||windowMark.hidden)return;
 const r=extent(),p=point(e),on=e.target===windowMark;
 const anchor=on?{u:p.u-r.left/r.w,v:p.v-r.top/r.h}:{u:r.sw/r.w/2,v:r.sh/r.h/2};
 if(!on)moveTo(p,anchor);
 held={id:e.pointerId,anchor};mount.setPointerCapture(e.pointerId);
});
mount.addEventListener('pointermove',e=>{if(held?.id===e.pointerId)moveTo(point(e),held.anchor);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])mount.addEventListener(event,e=>{if(held?.id===e.pointerId)held=null;});
for(const range of [x,y,size])range.addEventListener('input',paint);
document.querySelector('#reset').addEventListener('click',reset);
document.querySelector('#save').addEventListener('click',()=>{
  const sheet=document.createElement('canvas');
  sheet.width=1600;sheet.height=980;
  const c=sheet.getContext('2d');c.fillStyle='#faf7ee';c.fillRect(0,0,1600,980);
  const r=extent(),fit=Math.min(575/r.w,736/r.h);
  const w=r.w*fit,h=r.h*fit,px=52+(575-w)/2,py=76+(736-h)/2;
  c.drawImage(plate,px,py,w,h);
  c.fillStyle='#faf7ee';c.fillRect(688,116,864,648);c.drawImage(plate,r.left,r.top,r.sw,r.sh,688,116,864,648);
  c.strokeStyle='#27342f';c.lineWidth=6;c.strokeRect(px+r.left*fit,py+r.top*fit,r.sw*fit,r.sh*fit);
  c.strokeStyle='#fff8dd';c.lineWidth=3;c.strokeRect(px+r.left*fit,py+r.top*fit,r.sw*fit,r.sh*fit);
  c.fillStyle='#252b25';c.font='44px Georgia';c.fillText(selected.name,52,869,1495);
  c.font='23px sans-serif';c.fillText(selected.credit,52,921,1495);
  sheet.toBlob(blob=>{
    if(!blob){status.textContent='The print could not be saved.';return;}
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download='second-frame-study.png';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  },'image/png');
});
change(subjects.fish);
