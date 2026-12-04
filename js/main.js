
   const tabs=[...document.querySelectorAll('[role=tab]')];function activate(i,focus=false){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=i!==j});if(focus)tabs[i].focus()}tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(i));t.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();activate(n,true)}})});
   // IMAGE SLOTS: replace data-image="" with a relative path, e.g. images/portrait.jpg.
// Empty/invalid slots keep their styled fallback instead of displaying broken images.
document.querySelectorAll('img[data-image]').forEach(img=>{
  const path=img.dataset.image.trim(); if(!path) return;
  const figure=img.closest('.media-slot'), fallback=figure.querySelector('.media-fallback');
  const show=()=>{img.hidden=false;fallback.hidden=true;figure.classList.add('has-image')};
  const fail=()=>{img.hidden=true;fallback.hidden=false;figure.classList.remove('has-image')};
  img.addEventListener('load',show);img.addEventListener('error',fail);
  if(img.getAttribute('src')!==path) img.src=path;
  if(img.complete && img.naturalWidth) show();
});

// LIENS DE RÉALISATIONS : les boutons ne sont affichés que pour les URL HTTP(S) renseignées.
document.querySelectorAll('a[data-work-link]').forEach(a => {
  const url = (a.getAttribute('href') || '').trim();
  let valid = false;
  try { const parsed = new URL(url); valid = ['https:', 'http:'].includes(parsed.protocol); } catch (_) {}
  a.hidden = !valid;
});


// Carrousel et agrandissement des réalisations. Les liens images restent utilisables sans JS.
(()=>{
const track=document.getElementById('once-track');
if(track){const controls=[...document.querySelectorAll('[data-track-dir]')];const sync=()=>{controls.forEach(b=>b.disabled=Number(b.dataset.trackDir)<0?track.scrollLeft<=2:track.scrollLeft+track.clientWidth>=track.scrollWidth-2)};controls.forEach(b=>b.addEventListener('click',()=>{const item=track.querySelector('.portfolio-piece');const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.scrollBy({left:Number(b.dataset.trackDir)*(item.getBoundingClientRect().width+gap),behavior:'smooth'})}));track.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);sync()}
const dialog=document.getElementById('portfolio-dialog');if(!dialog||typeof dialog.showModal!=='function')return;
const img=dialog.querySelector('#portfolio-dialog-image'),caption=dialog.querySelector('#portfolio-dialog-caption'),counter=dialog.querySelector('.portfolio-dialog-counter'),prev=dialog.querySelector('.portfolio-dialog-prev'),next=dialog.querySelector('.portfolio-dialog-next');let items=[],index=0,origin=null;
function show(){const item=items[index];img.src=item.href;img.alt=item.dataset.caption;caption.textContent=item.dataset.caption;counter.textContent=`${index+1} / ${items.length}`;prev.disabled=index===0;next.disabled=index===items.length-1}
function move(delta){const n=index+delta;if(n>=0&&n<items.length){index=n;show()}}
document.querySelectorAll('[data-portfolio-group]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();origin=a;items=[...document.querySelectorAll('[data-portfolio-group]')].filter(x=>x.dataset.portfolioGroup===a.dataset.portfolioGroup);index=items.indexOf(a);show();dialog.showModal()}));prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));dialog.querySelector('.portfolio-dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{if(origin)origin.focus({preventScroll:true})});
})();
