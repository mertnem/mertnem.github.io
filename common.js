'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icons = {
 mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
 book:'<path d="M12 6C9 4 5 3.5 1.7 4.6v14c3.6-1 7.2-.7 10.3 1.2 3.1-1.9 6.7-2.2 10.3-1.2v-14C19 3.5 15 4 12 6ZM12 6v13.8"/>',
 paper:'<path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8zM14 2v6h6M8 12h8m-8 4h8"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M3 16V5a2 2 0 0 1 2-2h11"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 search:'<circle cx="10" cy="10" r="7.3"/><path d="m15.5 15.5 6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 print:'<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM18 11h1"/>'
};
function icon(name) {return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>'}
$$('[data-icon]').forEach(el=>{el.outerHTML=icon(el.dataset.icon)});
const nav = $('.nav'), menu = $('.menubtn');
function showMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) showMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){showMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.masthead'))showMenu(false)});
$$('[data-contact]').forEach(el=>el.addEventListener('click',()=>$('#contact').showModal()));
$$('dialog').forEach(d=>{
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
});
async function copyText(button,value) {
 const label=$('span',button), previous=label.textContent;
 try{await navigator.clipboard.writeText(value);label.textContent='Copied'}
 catch {
   const t=document.createElement('textarea');
   t.value=value;(button.closest('dialog')||document.body).append(t);t.select();
   let success=false;
   try{success=document.execCommand('copy')}catch{}
   t.remove();button.focus();
   if(!success){window.prompt('Copy this text',value);return}
   label.textContent='Copied';
 }
 button.disabled=true;
 setTimeout(()=>{button.disabled=false;label.textContent=previous},1700);
}
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText(b,b.dataset.copy)));

const preprints = [
 ['2612.07935','Which finite lattice extensions preserve congruence density?','George Grätzer','4 December'],
 ['2612.07944','A sharp bound on congruence density in finite lattice extensions','George Grätzer','4 December'],
 ['2610.20817','The Aᴬ problem for finite ordered sets','Jonathan David Farley and George Grätzer','14 October'],
 ['2610.20802','Two Short Proofs of the Aᴬ Theorem','George Grätzer','October'],
 ['2610.03986','Generalizing the Aᴬ Problem for Finite Ordered Sets','George Grätzer','2 October']
].map(([id,title,authors,date])=>({title,authors,year:2026,date,category:'preprints',source:'Preprint. arXiv:'+id+' ('+date+' 2026).',url:'https://arxiv.org/abs/'+id}));

