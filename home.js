'use strict';
const books=[
 ['tour','Lattice Theory: A Brief Tour','Birkhäuser','2026','978-3-032-21804-9','Start with the diagram of an ordered set. Examples lead from the first definitions to distributive lattices, congruences, and free lattices.'],
 ['algebra','Universal Algebra','Springer','2008','978-0-387-77487-9','What do groups, rings, and lattices have in common? A study of subalgebras, homomorphisms, and free algebras in a single setting. The 2008 volume reprints the second edition of 1979.'],
 ['foundation','Lattice Theory: Foundation','Birkhäuser','2011','978-3-0348-0018-1','A systematic treatment of lattice theory for graduate students and researchers. The book develops the theory from ordered sets through distributive lattices, congruences, varieties, and free products.'],
 ['latex','Text and Math Into LaTeX','Springer','2024','978-3-031-55281-6','The sixth edition opens with a short course. Once you have typeset your first article, use the later chapters as a reference for formulas, tables, bibliographies, and books.'],
 ['english','The Little Book of Math into English','Springer','2024','978-3-031-65161-8','Where does the comma go after a formula? How should a sentence begin if the first word is a mathematical symbol? A guide to the small decisions that make a proof easier to read.'],
 ['congruences','The Congruences of a Finite Lattice','Birkhäuser','2023','978-3-031-29063-3','The third edition takes a proof-by-picture approach. Diagrams show how to build finite lattices with prescribed congruences and how to extend lattices while preserving their congruences.'],
 ['ai','ChatGPT for Math','Springer','2026','978-3-032-27286-7','Try small cases of a mathematical problem, look for a pattern, then put it to the test. Worked examples show how to evaluate a proposed argument and check the answer.'],
 ['general','General Lattice Theory','Birkhäuser','1978','978-3-0348-7633-9','The first edition grew out of more than a decade of work. It brings together the theory of ideals, congruences, free products, and equational classes of lattices.']
];
const shelf=$('#shelf'), bookDialog=$('#book-dialog');
for(const [id,title,publisher,year,isbn,description] of books){
 const src='covers/'+id+'.jpg',item=document.createElement('button'), meta=publisher+' · '+year;
 item.type='button';item.className='book';item.setAttribute('aria-haspopup','dialog');
 item.innerHTML='<span class="jacket"><img src="'+src+'" alt=""></span><span class="book-name">'+title+'</span><span class="meta">'+meta+'</span>';
 item.addEventListener('click',()=>{
   $('.jacket img', bookDialog).src=src;
   $('#book-title').textContent=title;
   $('.meta', bookDialog).textContent=meta;
   $('#description').textContent=description;
   $('#publisher').href='https://link.springer.com/book/10.1007/'+isbn;
   bookDialog.showModal();
 });
 shelf.append(item);
}
const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
function slide(delta){
 const last=shelf.scrollWidth-shelf.clientWidth;
 const step=shelf.children[1].offsetLeft-shelf.children[0].offsetLeft;
 const left=delta<0 && shelf.scrollLeft<3 ? last : delta>0 && shelf.scrollLeft>=last-3 ? 0 : shelf.scrollLeft+step*delta;
 shelf.scrollTo({left,behavior:motion.matches?'instant':'smooth'});
}
$('#prev').addEventListener('click',()=>slide(-1));
$('#next').addEventListener('click',()=>slide(1));
shelf.addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
 event.preventDefault();
 const dir=event.key==='ArrowLeft'?-1:1;
 if(event.target===shelf){slide(dir);return}
 const items=$$('.book',shelf);
 const target=items[(items.indexOf(event.target)+dir+items.length)%items.length];
 target.focus({preventScroll:true});target.scrollIntoView({block:'nearest',inline:'nearest'});
});
for(const {title,url,authors,date,year} of preprints.slice(0,3)){
 const row=document.createElement('article');row.className='paper';
 row.innerHTML='<p class="paper-date">'+date+' '+year+'</p><div><h3><a target="_blank" rel="noopener" href="'+url+'">'+title.replace('Aᴬ','<i>A</i><sup><i>A</i></sup>')+'</a></h3><p class="meta">'+authors+' · Preprint</p></div><a class="plain" target="_blank" rel="noopener" href="'+url.replace('/abs/','/pdf/')+'" aria-label="PDF of '+title+'">Read PDF</a>';
 $('#papers').append(row);
}
const nodes=[[30,180,32],[6,49,106],[10,180,106],[15,311,106],[2,49,180],[3,180,180],[5,311,180],[1,180,254]];
const buttons=new Map();
let chosen=[6,10];
function gcd(a,b){return b?gcd(b,a%b):a}
function paint(){
 const [a,b]=chosen,m=b?gcd(a,b):null,j=b?a*b/m:null;
 buttons.forEach((btn,k)=>{
  btn.setAttribute('aria-pressed',String(chosen.includes(k)));
  btn.classList.toggle('meet',k===m);
  btn.classList.toggle('join',k===j);
  btn.setAttribute('aria-label',k+(k===m?', meet':k===j?', join':''));
 });
 $('#answer').textContent=b?'The meet of '+a+' and '+b+' is '+m+', their greatest common divisor. Their join is '+j+', their least common multiple.':a+' is selected. Choose a second number.';
}
for (const [value,x,y] of nodes){
 for(const [higher,x2,y2] of nodes.filter(([v])=>[2,3,5].includes(v/value))){
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  for(const [attr,n] of Object.entries({x1:x,y1:y,x2,y2}))line.setAttribute(attr,n);
  $('#lines').append(line);
 }
 const b=document.createElement('button');b.className='element';b.type='button';
 b.style.left=x/360*100+'%';b.style.top=y/286*100+'%';b.textContent=value;
 b.addEventListener('click',()=>{chosen=chosen.length===2||chosen[0]===value?[value]:[chosen[0],value];paint()});
 buttons.set(value,b);$('.drawing').append(b);
}
paint();
const sections=[$('#books'),$('#research'),$('#about')];
function navUpdate(){
 let current='top';
 for(const section of sections) if(section.getBoundingClientRect().top<window.innerHeight*.33)current=section.id;
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)current='about';
 for(const navItem of $$('.nav a')){
  if(navItem.dataset.section===current)navItem.setAttribute('aria-current',current==='top'?'page':'location');
  else navItem.removeAttribute('aria-current');
 }
}
window.addEventListener('scroll',navUpdate,{passive:true});
navUpdate();
