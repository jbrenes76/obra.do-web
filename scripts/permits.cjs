'use strict';
const territories=[
  {
    "p": "Distrito Nacional",
    "k": "distrito-nacional",
    "m": "Distrito Nacional",
    "s": "distrito-nacional",
    "office": "Dirección de Planeamiento Urbano · ADN",
    "fresh": {
      "name": "Uso de suelo y evaluación del anteproyecto",
      "refs": [
        [
          "Certificación de uso de suelo",
          "https://adn.gob.do/solicitud-de-certificacion-de-uso-de-suelo-2/"
        ],
        [
          "Solicitud de anteproyecto",
          "https://adn.gob.do/solicitud-de-anteproyecto/"
        ]
      ],
      "items": [
        "Prepara formulario, respaldo de propiedad, mensura, documento de identidad y ubicación del inmueble.",
        "Si actúas por el titular, revisa el poder notariado y los datos del inmueble que exige el ADN.",
        "Para la evaluación del anteproyecto, revisa formato de planos, documentación del arquitecto y entregables en su ficha."
      ],
      "note": "Para Gazcue o Zona Colonial, las fichas del ADN indican una no objeción de Patrimonio Monumental. Verifica el polígono y el canal de depósito antes de ir."
    },
    "change": {
      "name": "Remodelación, anexo o cambio de uso",
      "refs": [
        [
          "Catálogo de Planeamiento Urbano",
          "https://adn.gob.do/servicios-planeamiento-urbano/"
        ],
        [
          "Remodelación y cambio de uso de suelo",
          "https://adn.gob.do/solicitud-de-remodelacion-y-cambio-de-uso-de-suelo/"
        ]
      ],
      "items": [
        "Confirma cuál ficha municipal corresponde: remodelación/anexo no es lo mismo que remodelación con cambio de uso.",
        "Si vas por remodelación con cambio de uso, localiza licencia y planos aprobados del inmueble existente, y prepara planos de la intervención.",
        "Para ese mismo trámite, coteja las condiciones sobre cargas, colindantes y condominio en la ficha, según tu caso."
      ],
      "note": "No apliques la lista de cambio de uso a toda ampliación."
    }
  },
  {
    "p": "Santo Domingo",
    "k": "santo-domingo",
    "m": "Santo Domingo Este",
    "s": "santo-domingo-este",
    "office": "Dirección de Planeamiento Urbano · ASDE",
    "fresh": {
      "name": "No objeción al uso de suelo",
      "refs": [
        [
          "Certificado de no objeción al uso de suelo",
          "https://ayuntamientosde.gob.do/certificado-de-uso-de-suelo/"
        ],
        [
          "Requisitos para presentar anteproyectos",
          "https://ayuntamientosde.gob.do/requisitos-para-presentar-anteproyectos/"
        ]
      ],
      "items": [
        "Prepara carta para Planeamiento Urbano, título con la documentación que indica la ficha y copia de la mensura.",
        "Prepara la ubicación del proyecto y el levantamiento del uso y densidad del entorno señalado por el ASDE.",
        "Pregunta si corresponde depositar anteproyecto o proyecto definitivo y qué aprobación de planos debes obtener antes de pasar al MIVHED."
      ],
      "note": "Las fichas municipales publican montos distintos según el trámite. Confirma la categoría y solicita la liquidación antes de pagar."
    },
    "change": {
      "name": "Cambios en obra existente",
      "refs": [
        [
          "Certificado para cambio de uso",
          "https://ayuntamientosde.gob.do/certificados-para-cambios-de-usos-de-suelo/"
        ],
        [
          "Contacto institucional",
          "https://ayuntamientosde.gob.do/contacto/"
        ]
      ],
      "items": [
        "Si cambia el uso, consulta la ficha municipal específica y localiza el certificado de uso de suelo vigente.",
        "Si solo amplías o remodelas, confirma por escrito en Planeamiento Urbano qué expediente corresponde; no se verificó una ficha municipal específica para todos esos casos."
      ],
      "note": "Trámites separados publicados por el ASDE: demolición y permiso de verja.",
      "extra": [
        [
          "Demolición de estructuras",
          "https://ayuntamientosde.gob.do/certificados-de-permiso-para-demolicion-de-estructuras/"
        ],
        [
          "Permiso de verja",
          "https://ayuntamientosde.gob.do/permiso-de-verja/"
        ]
      ]
    }
  },
  {
    "p": "Santiago",
    "k": "santiago",
    "m": "Santiago de los Caballeros",
    "s": "santiago-de-los-caballeros",
    "office": "Oficina Municipal de Planeamiento Urbano · Ayuntamiento de Santiago",
    "fresh": {
      "name": "No objeción al uso de suelo",
      "refs": [
        [
          "Servicio municipal de no objeción",
          "https://ayuntamientosantiago.gob.do/servicios/no-objecion-al-uso-de-suelo"
        ],
        [
          "Guía municipal publicada (edición de 2016)",
          "https://ayuntamientosantiago.gob.do/download/29/ompu-y-pot/2921/Documentacion-permisos-usos-de-suelo.pdf_%3B%20filename_%3DUTF-8%27%27Documentacion-permisos-usos-de-suelo.pdf#page=1"
        ]
      ],
      "items": [
        "Como preparación, reúne título, mensura y ubicación del predio: son documentos que recoge la guía municipal.",
        "Verifica con la oficina la carta firmada, los planos de anteproyecto que correspondan y cuándo presenta el arquitecto responsable."
      ],
      "note": "La guía documental es de 2016. Confirma requisitos, formatos, tasa y canal vigentes con la oficina municipal antes del depósito."
    },
    "change": {
      "name": "Ampliación o remodelación: consulta municipal",
      "refs": [
        [
          "Ayuntamiento de Santiago",
          "https://ayuntamientosantiago.gob.do/"
        ],
        [
          "Servicio de no objeción al uso de suelo",
          "https://ayuntamientosantiago.gob.do/servicios/no-objecion-al-uso-de-suelo"
        ]
      ],
      "items": [
        "Lleva a consulta la licencia y los planos aprobados, más un resumen de los cambios proyectados.",
        "Solicita a Planeamiento Urbano que confirme si necesitas actualizar el uso de suelo, la no objeción o el anteproyecto."
      ],
      "note": "No se verificó una ficha local actual que detalle este caso. Estos son pasos de consulta, no una lista de requisitos municipales."
    }
  }
];
const checked='2026-12-20';
const national={
 fresh:['MIVHED · Licencia y permisos asociados','https://mivhed.gob.do/permisos-y-licencias-de-construccion/licencia-de-construccion-y-permisos-asociados/'],
 change:['MIVHED · Modificación de licencia','https://mivhed.gob.do/permisos-y-licencias-de-construccion/modificacion-de-licencia-de-construccion/'],
 vuc:['Ventanilla Única de Construcción','https://www.vuc.gob.do/'],
 transition:['MIVHED · Transición al Código de Construcción','https://mivhed.gob.do/noticias-nuevas/mivhed-establece-periodo-de-transicion-de-un-ano-para-implementacion-del-codigo-de-construccion-de-la-republica-dominicana/']
};
const types={fresh:{slug:'obra-nueva',label:'Obra nueva'},change:{slug:'ampliacion-remodelacion',label:'Ampliación o remodelación'}};
const mount=(section)=>'/permisos/'+section.k+'/'+section.s+'/';
function renderPermits({page,hero,esc,link}){
 const assets={};
 const make=(path,title,tag,desc,body)=>{assets[path.slice(1)+'index.html']=page(title,desc,path,hero(tag,title,desc)+body,'Permisos');};
 const sources=list=>'<ul>'+list.map(row=>'<li>'+link(...row)+'</li>').join('')+'</ul>';
 const checklist=rows=>'<ul class="permit-checklist">'+rows.map(item=>'<li><label><input type="checkbox"><span>'+esc(item)+'</span></label></li>').join('')+'</ul>';
 const byProvince=new Map();
 for(const t of territories) byProvince.set(t.p,[...(byProvince.get(t.p)??[]),t]);
 make('/permisos/','Permisos de obra','GUÍA TERRITORIAL · RD','Elige dónde vas a construir y qué tipo de obra tienes. La ficha separa la revisión municipal, la licencia nacional y los vistos buenos especiales.',`<div class="reading"><section><h2>Elige provincia o demarcación</h2><p>Cobertura inicial: Distrito Nacional y un municipio verificado en cada una de las provincias Santo Domingo y Santiago. Otras demarcaciones se incorporarán conforme se verifiquen sus fuentes.</p><div class="grid route-cards">${[...byProvince].map(([name,group])=>`<section class="card"><h3>${esc(name)}</h3><ul>${group.map(t=>`<li>${link(t.m===t.p?'Abrir ficha del Distrito Nacional':t.m,mount(t))}</li>`).join('')}</ul></section>`).join('')}</div></section><aside class="callout"><strong>¿Tu municipio no aparece?</strong><p>Consulta a Planeamiento Urbano de la demarcación del inmueble y revisa ${link(...national.fresh)}. Que un municipio no aparezca aquí no elimina sus requisitos.</p></aside></div>`);
 for(const t of territories){
  const base=mount(t);
  make(base,t.m,`PERMISOS DE OBRA · ${t.p}`,'Escoge el trámite según el alcance de tu proyecto.',`<div class="reading"><p>${link('← Todas las demarcaciones','/permisos/')}</p><section><h2>¿Qué vas a hacer?</h2><div class="grid route-cards">${Object.values(types).map(k=>`<a class="lane" href="${base+k.slug}/"><strong>${esc(k.label)}</strong><p>Abre la ruta y la lista imprimible.</p></a>`).join('')}</div></section><p class="fine">Autoridad local de referencia: ${esc(t.office)}.</p></div>`);
  for(const [key,type] of Object.entries(types)){
    const m=t[key], isNew=key==='fresh';
    const central=isNew?[
     'Reúne título y mensura, junto con la certificación de uso de suelo y retiros y la no objeción al proyecto que indica MIVHED.',
     'El equipo técnico debe cotejar planos, memorias, soporte de la colegiatura y estudio geotécnico con el listado oficial.',
     'Verifica en ese listado la documentación ambiental y anexos específicos de tu proyecto antes de cargar el expediente.'
    ]:[
     'Si existe licencia, localiza la versión aprobada, su documentación del inmueble y los planos y memorias que correspondan al cambio.',
     'Si cambian uso, linderos, densidad, altura o condiciones de servicios municipales, revisa el nuevo soporte municipal exigido en la ficha nacional.',
     'Si cambia la estructura, la cimentación o el diseño hidrosanitario, verifica las memorias y estudios específicos. Revisa si procede actualizar aprobaciones ambientales o turísticas previas según la ficha del MIVHED.'
    ];
    make(base+type.slug+'/',type.label+' · '+t.m,`PERMISOS DE OBRA · ${t.p}`,'Lista orientativa para preparar el expediente. Marca lo que ya tienes o guarda esta página como PDF desde el navegador.',`<div class="reading"><p class="permit-back">${link('← Cambiar tipo de obra',base)} · ${link('Cambiar demarcación','/permisos/')}</p><p class="fine">Fuentes consultadas el <time datetime="${checked}">20 de diciembre de 2026</time>. Fecha de consulta, no de emisión. Las casillas no se guardan ni se envían.</p>
    <section><h2>1. Ayuntamiento · ${esc(m.name)}</h2><p><strong>Oficina:</strong> ${esc(t.office)}.</p>${checklist(m.items)}<p>${esc(m.note)}</p>${sources([...m.refs,...(m.extra??[])])}</section>
    <section><h2>2. Otras entidades · Revisa si aplica</h2><p>Determina si la zona o el uso exige avales especiales: patrimonio, turismo, medio ambiente, derecho de vía u otra autoridad. No trates esta lista como exhaustiva ni des por hecho que cada aval aplica a toda obra. Valida cuáles debes obtener <strong>antes</strong> de depositar.</p>${isNew?'':'<p>Si no existe licencia previa, no presupongas que puedes tramitar una modificación. Pide la clasificación del caso al ayuntamiento y al MIVHED.</p>'}</section>
    <section><h2>3. MIVHED · ${isNew?'Licencia de construcción':'Modificación de licencia existente'}</h2>${checklist(central)}<p>Consulta el servicio oficial y deposita por la VUC cuando corresponda. Guarda el número de expediente, responde observaciones y espera la autorización que cubra el alcance a ejecutar.</p>${sources([national[key],national.vuc,national.transition])}</section>
    <aside class="callout"><strong>No comiences con una certificación municipal solamente.</strong><p>El uso de suelo o la no objeción no sustituye la licencia ni una autorización expresa que habilite trabajos preliminares. Confirma clasificación, documentos, costos y vigencias con las autoridades. Esta ficha no lista todos los requisitos.</p></aside></div>`);
  }
 }
 return assets;
}
module.exports={renderPermits,territories,types,mount};
