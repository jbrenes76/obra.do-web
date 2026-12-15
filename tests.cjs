const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const fromRoot = (filename)=>fs.readFileSync(filename,'utf8');
const html = fromRoot('index.html');
assert.match(html,/<html lang="es-DO">/);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),'Missing anchor '+id);
const dataKeys=[...html.matchAll(/data-key="([^"]+)"/g)].map(m=>m[1]);
assert.equal(dataKeys.length,18);
assert.equal(new Set(dataKeys).size,18);
const elements={};
const make=(properties={})=>({...properties,listeners:{},addEventListener(name,fn){this.listeners[name]=fn;}});
const boxes=dataKeys.map(key=>make({checked:false,dataset:{key}}));
const numbers={planned:100,price:1000,done:63,cert:60,paid:45000};
for(const [key,valueAsNumber] of Object.entries(numbers))elements[key]=make({valueAsNumber});
elements.evidence=make({value:'pending'});
const saved=new Map([['obra-do-checklist-v1',JSON.stringify({[dataKeys[0]]:true})]]);
const document={
 getElementById(id){assert.ok(ids.includes(id),'Access to missing DOM id '+id);return elements[id]??=make();},
 querySelectorAll(selector){assert.equal(selector,'[data-key]');return boxes;}
};
const program=html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(program);
vm.runInNewContext(program[1],{document,localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}});
assert.equal(elements.progress.textContent,'1 de 18 tareas marcadas');
boxes[1].checked=true;
boxes[1].listeners.change();
assert.equal(elements.progress.textContent,'2 de 18 tareas marcadas');
assert.equal(JSON.parse(saved.get('obra-do-checklist-v1'))[dataKeys[1]],true);
elements.reset.listeners.click();
assert.equal(elements.progress.textContent,'0 de 18 tareas marcadas');
const amount=new Intl.NumberFormat('es-DO',{style:'currency',currency:'DOP'});
for(const [key,value] of Object.entries({base:100000,gross:60000,cash:45000}))assert.equal(elements[key].textContent,amount.format(value));
elements.cert.valueAsNumber=64;
elements.calc.listeners.input();
assert.match(elements.note.textContent,/excede lo reportado/);
elements.cert.valueAsNumber=-1;
elements.calc.listeners.input();
assert.equal(elements.gross.textContent,'—');
for(const [value,label] of [['pending','Pendiente'],['fail','No conforme'],['pass','Listo']]){
 elements.evidence.value=value;
 elements.evidence.listeners.change();
 assert.ok(elements.decision.textContent.startsWith(label));
}
assert.match(fromRoot('404.html'),/href="\/#ruta"/);
assert.match(fromRoot('_headers'),/^\/\*\n {2}X-Content-Type-Options: nosniff/m);
console.log('Obra.do: anchors, checklist persistence and reset, amounts, validation, and the three reception states passed.');
