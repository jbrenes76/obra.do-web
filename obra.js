'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const read=key=>{try{return localStorage.getItem(key)}catch{return null}};
 const write=(key,v)=>{try{localStorage.setItem(key,v)}catch{}};
 const themes=new Set(['auto','light','dark']), selector=$('obra-theme'), control=$('theme-control');
 const media=typeof matchMedia==='function'?matchMedia('(prefers-color-scheme: dark)'):null;
 const stored=read('obra-do-theme'), valid=themes.has(stored)?stored:'auto';
 if(selector&&control){
  selector.value=valid;
  const apply=()=>{const choice=themes.has(selector.value)?selector.value:'auto';document.documentElement.dataset.theme=choice==='auto'?(media?.matches?'dark':'light'):choice;};
  selector.addEventListener('change',()=>{apply();write('obra-do-theme',selector.value);});media?.addEventListener?.('change',apply);
  apply();control.hidden=false;
 }
 const firm=$('business-check');if(!firm)return;
 const boxes=[...firm.querySelectorAll('[data-firm]')],key='obra-do-empresa-v1';
 let saved={};try{saved=JSON.parse(read(key)||'{}')||{}}catch{}
 for(const box of boxes)box.checked=saved[box.dataset.firm]===true;
 const update=()=>{$('firm-progress').textContent=boxes.filter(b=>b.checked).length+' de '+boxes.length+' tareas marcadas';};
 const persist=()=>{write(key,JSON.stringify(Object.fromEntries(boxes.map(b=>[b.dataset.firm,b.checked]))));update();};
 for(const box of boxes)box.addEventListener('change',persist);
 $('firm-reset').addEventListener('click',()=>{for(const box of boxes)box.checked=false;persist();});
 update();firm.hidden=false;
})();
