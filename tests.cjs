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
elements['req-choice']=make({value:'prepare'});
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
const reqFields=['req-owner','req-doc','req-observation','req-action','req-result'];
const fields=(...values)=>reqFields.forEach((id,i)=>{elements[id].value=values[i];});
const reqInput=()=>elements['requirement-form'].listeners.input();
const reqSwitch=value=>{elements['req-choice'].value=value;elements['req-choice'].listeners.change();};
fields('','','','','conforme');reqInput();
assert.match(elements['req-status'].textContent,/Aún no listo/);
fields('Residente','Plano ficticio A-01','Se cotejó la revisión','','conforme');reqInput();
assert.match(elements['req-status'].textContent,/listo para recomendar/);
reqSwitch('execute');
assert.equal(elements['req-doc'].value,'');
fields('Supervisión','','Sin ficha','Completar ficha','observed');reqInput();
assert.match(elements['req-status'].textContent,/Observación registrada/);
reqSwitch('prepare');
assert.equal(elements['req-doc'].value,'Plano ficticio A-01');
elements['req-reset'].listeners.click();
assert.equal(elements['req-doc'].value,'');
reqSwitch('execute');
assert.equal(elements['req-action'].value,'Completar ficha');
assert.equal(JSON.parse(saved.get('obra-do-requisitos-v1')).prepare,undefined);
assert.equal(elements.progress.textContent,'0 de 18 tareas marcadas');
assert.match(fromRoot('404.html'),/href="\/#ruta"/);
assert.match(fromRoot('_headers'),/^\/\*\n {2}X-Content-Type-Options: nosniff/m);
console.log('Obra.do: anchors, checklist persistence and reset, amounts, validation, the reception states and requirement workflow passed.');


const firm=fromRoot('empresa.html');
const combined=html+'\n'+firm;
assert.match(html,/<h1>De la idea a la entrega\.<\/h1>/);
assert.match(html,/href="\/empresa\.html"/);
for(const path of ['obra.css','obra.js','marca.svg'])assert.ok(combined.includes('/'+path));
const firmIds=[...firm.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(firmIds).size,firmIds.length);
for(const [,id] of firm.matchAll(/href="#([^"]+)"/g))assert.ok(firmIds.includes(id),'Missing business guide anchor: '+id);
const firmKeys=[...firm.matchAll(/data-firm="([^"]+)"/g)].map(m=>m[1]);
assert.equal(firmKeys.length,6);assert.equal(new Set(firmKeys).size,6);
assert.match(firm,/Cámara de Comercio/);assert.match(firm,/primera obra/);assert.match(firm,/TSS/);assert.match(firm,/RPE/);
const firmElements={},firmBoxes=firmKeys.map(key=>make({checked:false,dataset:{firm:key}}));
firmElements['business-check']=make({hidden:true,querySelectorAll:q=>{assert.equal(q,'[data-firm]');return firmBoxes;}});
const docRoot={dataset:{}},system=make({matches:true});
saved.set('obra-do-empresa-v1',JSON.stringify({[firmKeys[0]]:true}));
vm.runInNewContext(fromRoot('obra.js'),{document:{documentElement:docRoot,getElementById(id){assert.ok(firmIds.includes(id));return firmElements[id]??=make();}},localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},matchMedia:()=>system});
assert.equal(docRoot.dataset.theme,'dark');
firmElements['obra-theme'].value='light';firmElements['obra-theme'].listeners.change();assert.equal(saved.get('obra-do-theme'),'light');
assert.equal(docRoot.dataset.theme,'light');
assert.equal(firmElements['business-check'].hidden,false);
assert.equal(firmElements['firm-progress'].textContent,'1 de 6 tareas marcadas');
firmBoxes[2].checked=true;firmBoxes[2].listeners.change();assert.equal(JSON.parse(saved.get('obra-do-empresa-v1'))[firmKeys[2]],true);
firmElements['firm-reset'].listeners.click();assert.equal(firmElements['firm-progress'].textContent,'0 de 6 tareas marcadas');
assert.equal(elements.progress.textContent,'0 de 18 tareas marcadas');
assert.match(fromRoot('obra.css'),/\[data-theme=dark\]/);
assert.equal(JSON.parse(fromRoot('wrangler.jsonc')).assets.directory,'./dist');
console.log('Obra.do: people-facing guide, anchors, branding, saved appearance and separate business checklist passed.');

const {output,guides}=require('./scripts/guides.cjs');
assert.equal(guides.length,7);
const published=new Set(['index.html','empresa.html','obra.css','obra.js','marca.svg','404.html','_headers',...Object.keys(output)]);
const routeFile=url=>{const p=url.split('#')[0];return p.endsWith('/')?p.slice(1)+'index.html':p.slice(1)};
for(const [file,page] of Object.entries(output).filter(([f])=>f.endsWith('.html'))){
 assert.match(page,/<html lang="es-DO">/);
 assert.equal([...page.matchAll(/<h1>/g)].length,1);
 assert.match(page,/href="#contenido"/);
 assert.match(page,/rel="canonical"/);
 for(const [,url] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
   assert.ok(published.has(routeFile(url)),file+' links to missing '+url);
   const anchor=url.split('#')[1];
   if(anchor)assert.ok(fromRoot(routeFile(url)).includes('id="'+anchor+'"'),file+' links to missing anchor '+url);
 }
}
for(const g of guides){
 const page=output['etapas/'+g.slug+'/index.html'];
 for(const label of ['Qué necesitas','Procedimiento','Antes de avanzar','Fuentes para verificar'])assert.ok(page.includes(label),g.slug+' lacks '+label);
 assert.equal(g.steps.length,4);
 assert.ok(output['sitemap.xml'].includes('/etapas/'+g.slug+'/'));
}
for(const file of ['matriz-permisos','metrado-cubicacion','observaciones','conciliacion-cierre'])assert.match(output['recursos/'+file+'.csv'],/;.+\r\n.+\r\n$/);
assert.match(output['brandbook/index.html'],/content="noindex"/);
assert.ok(!output['sitemap.xml'].includes('brandbook'));
for(const page of [html,firm,...Object.values(output)])assert.ok(!page.includes('href="/brandbook/'));
for(const page of [html,firm])assert.match(page,/href="\/etapas\/"/);
console.log('Obra.do: seven guides, valid navigation, template downloads and unlisted brandbook passed.');

{
 const lab=output['lab/index.html'];
 assert.match(lab,/<meta name="robots" content="noindex">/);
 assert.match(lab,/<link rel="canonical" href="https:\/\/obra\.do\/lab\/">/);
 assert.ok(!output['sitemap.xml'].includes('/lab'));
 for(const page of [html,firm,fromRoot('404.html'),...Object.values(output)]) {
  assert.doesNotMatch(page,/<a\b[^>]*href="(?:https:\/\/obra\.do)?\/lab(?:[/?#"])/i);
 }
 assert.match(lab,/href="\/etapas\/presupuesto\/"/);
 for(const name of ['Claude','Gemini','ChatGPT']) assert.ok(lab.includes('>'+name+'</option>'));
 const text=make({value:'RD$ & m² #1\n¿Cotización?'}), ai=make({value:'claude'});
 const send=make({parentElement:{}}), open=make({setAttribute(){}});
 const controls={textarea:text,select:ai,input:send,'[data-open]':open,'[data-copy]':make(),
  '[data-hint]':{},'[data-status]':{},'.prompt-actions':{}};
 const calls=[];
 const mockWindow={addEventListener(){},open:(...args)=>calls.push(args)};
 const mockDocument={querySelectorAll:s=>{
  assert.equal(s,'[data-prompt]');
  return [{querySelector:selector=>controls[selector]}];
 }};
 vm.runInNewContext(output['lab/prompt.js'],{document:mockDocument,window:mockWindow});
 assert.equal(calls.length,0);
 open.listeners.click();
 assert.deepEqual(calls.pop(),['https://claude.ai/new?q='+encodeURIComponent(text.value),'_blank','noopener,noreferrer']);
 ai.value='chatgpt'; ai.listeners.change();
 open.listeners.click();
 assert.equal(calls.pop()[0],'https://chatgpt.com/?prompt='+encodeURIComponent(text.value));
 send.checked=true; send.listeners.change();
 open.listeners.click();
 assert.equal(calls.pop()[0],'https://chatgpt.com/?q='+encodeURIComponent(text.value));
 ai.value='gemini'; ai.listeners.change();
 assert.equal(send.checked,false);
 assert.match(controls['[data-hint]'].textContent,/Pégalo/);
 text.value=' '; text.listeners.input();
 assert.ok(open.disabled && controls['[data-copy]'].disabled);
 console.log('Obra.do: Lab sin listar, selector de IA y codificación del prompt verificados.');
}

{

const permitOutput=require('./scripts/guides.cjs').output;
const {territories,types,mount}=require('./scripts/permits.cjs');
const title='Permisos de obra';
const routeFile=url=>url.slice(1)+'index.html';
const permitIndex=permitOutput[routeFile('/permisos/')];
assert.ok(permitIndex.includes(title));
assert.match(html,/href="\/permisos\/"/);
assert.match(permitOutput['etapas/permisos/index.html'],/href="\/permisos\/"/);
const dataKeysForPermits=new Set();
for(const territory of territories){
 const route=mount(territory);
 assert.ok(permitIndex.includes('href="'+route+'"'));
 for(const [key,t] of Object.entries(types)){
  const url=route+t.slug+'/';
  assert.ok(!dataKeysForPermits.has(url));
  dataKeysForPermits.add(url);
  const detail=permitOutput[routeFile(url)];
  assert.ok(permitOutput[routeFile(route)].includes('href="'+url+'"'));
  assert.ok(detail.includes(territory.m)&&detail.includes(territory.office));
  assert.ok(detail.includes('permit-checklist')&&detail.includes('https://www.vuc.gob.do/'));
  assert.ok(detail.includes('No comiences con una certificación municipal solamente.'));
  assert.ok(detail.includes('https://obra.do'+url));
  assert.ok(permitOutput['sitemap.xml'].includes('<loc>https://obra.do'+url+'</loc>'));
  assert.ok(territory[key].refs.length>=2);
 }
}
assert.equal(Object.keys(permitOutput).filter(k=>k.startsWith('permisos/')).length,1+territories.length*3);
const inapaGuide=permitOutput['etapas/permisos/index.html'];
const inapaSection=inapaGuide.match(/<section id="proyectos-hidrosanitarios-inapa">[\s\S]*?<\/section>/);
assert.ok(inapaSection);
for(const source of ['https://inapa.gob.do/servicios/aprobacion-de-proyectos-hidrosanitarios/','https://inapa.gob.do/transparencia/portal-institucional/proyectos/reglamentos-y-requerimientos-de-proyectos/','https://www.gob.do/servicios/aprobacion-de-proyectos-hidrosanitarios','https://inapa.gob.do/servicios/nuevo-contrato-de-servicio-de-agua-potable/']){
 assert.ok(inapaSection[0].includes('href="'+source+'"'));
 assert.ok(permitOutput['recursos/index.html'].includes('href="'+source+'"'));
}
assert.match(inapaSection[0],/jurisdicción del INAPA/);
assert.match(inapaSection[0],/no equivale a la licencia/);
assert.ok(inapaSection[0].includes('href="/recursos/matriz-permisos.csv"'));
assert.ok(inapaGuide.includes('id="acometidas-caasd"'));
console.log('Obra.do: INAPA, cuatro fuentes, separación de trámites y matriz verificados.');
console.log('Obra.do: verificados enlaces, fuentes y rutas de permisos.');

}
