'use strict';
const records=[...preprints,...catalogue];
const textSearch = s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
for(const item of records) item.key=textSearch([item.title,item.authors,item.source,item.year].join(' '));
const q=$('#q'),category=$('#type'),year=$('#year'),form=$('#filters'),results=$('#results');
const params=new URLSearchParams(location.search);
const labels={books:'Book',research:'Research paper',other:'Other paper',preprints:'Preprint'};
q.value=params.get('q')||'';
category.value=Object.hasOwn(labels,params.get('type'))?params.get('type'):'';
function matchesType(p){return !category.value||category.value===p.category||(category.value==="research"&&p.category==="preprints")}
function setYears(wanted) {
 const years=[...new Set(records.filter(p=>matchesType(p)).map(p=>String(p.year)))];
 year.length=1;
 for(const y of years)year.add(new Option(y,y));
 year.value=years.includes(wanted)?wanted:'';
}
setYears(params.get('year'));
function child(el,tag,cls,str) {
 const e=document.createElement(tag);e.className=cls;e.textContent=str||'';el.append(e);return e;
}
function resultList(filtered){
 const content=document.createDocumentFragment();
 let prevYear,list;
 for(const p of filtered){
  if(prevYear!==p.year){
   prevYear=p.year;
   const group=child(content,'section','year-group');
   child(group,'h2','date-heading',p.year);
   list=child(group,'div','entries');
  }
  const row=child(list,'article','citation');
  const details=child(row,'div','details');
  const title=child(details,'h3','entry-title');
  const link=p.url?child(title,'a',''):title;
  if(p.url){link.href=p.url;link.target='_blank';link.rel='noopener'}
  link.textContent=p.title;
  child(details,'p','byline',p.authors);
  child(details,'p','meta',p.source);
  const controls=child(row,'div','cite-actions');
  const copy=child(controls,'button','cite');
  copy.type='button';
  copy.innerHTML=icon('copy')+'<span>Copy citation</span>';
  const citation=p.authors.replace(/\.$/, '')+'. '+p.title+(/[.!?]$/.test(p.title)?' ':'. ')+p.source;
  copy.addEventListener('click',()=>copyText(copy,citation));
  if(p.url){
    const arxiv=p.url.includes('arxiv.org/abs/');
    const visit=child(controls,'a','plain',arxiv?'Read PDF':p.category==='books'?'Publisher':p.url.endsWith('.pdf')?'Read PDF':'Journal');
    visit.href=arxiv?p.url.replace('/abs/','/pdf/'):p.url;
    visit.target='_blank';visit.rel='noopener';
    visit.setAttribute('aria-label',visit.textContent+' for '+p.title);
  }
 }
 if(!filtered.length){
   const empty=child(content,'div','empty');
   child(empty,'h2','','No matches');
   child(empty,'p','','Try a different spelling, a shorter title, or another year.');
 }
 results.replaceChildren(content);
}
function update(){
 const words=textSearch(q.value).split(/\s+/);
 const filtered=records.filter(p=>(matchesType(p))&&(!year.value||p.year==year.value)&&words.every(w=>p.key.includes(w)));
 const n=filtered.length;
 $('#count').textContent=n+' '+(n===1?'entry':'entries')+(n>1&&filtered[0].year!==filtered[n-1].year?' · '+filtered[n-1].year+'–'+filtered[0].year:'');
 $('#print').hidden=n===0;
 const search=new URLSearchParams();
 for(const field of [q,category,year])if(field.value)search.set(field.name,field.value);
 const query=search.toString();
 $('#reset').hidden=!query;
 const url=location.pathname+(query?'?'+query:'');
 if(location.pathname+location.search!==url)history.replaceState(null,'',url);
 resultList(filtered);
}
category.addEventListener('change',()=>{setYears(year.value);update()});
year.addEventListener('change',update);
q.addEventListener('input',update);
form.addEventListener('submit',event=>{event.preventDefault();update();q.blur()});
$('#reset').addEventListener('click',()=>{
 q.value='';category.value='';setYears('');update();q.focus();
});
$('#print').addEventListener('click',()=>window.print());
update();
