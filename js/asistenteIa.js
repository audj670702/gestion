// SCaD · Asistente IA en GESTIÓN · v0.1.1
import { API_BASE, authToken, hasToken, refreshToken } from './auth.js';
// SCaD · Formato seguro de respuesta v0.1.0. No HTML de entrada, no navegación libre.
function formatAnswerText(value) {
  const text=String(value??'').replace(/\r\n?/g,'\n').trim();
  // Convertir enumeraciones corridas 1. ... 2. ... en líneas, solo si son consecutivas.
  return text.split('\n').map(line=>{
    const markers=[...line.matchAll(/(?:^|\s)(\d{1,2})\.\s+(?=\S)/g)];
    if(markers.length>=2 && Number(markers[0][1])===1 && markers.every((m,i)=>Number(m[1])===i+1)){
      let out='',start=0;
      for(const m of markers){const pos=m.index+(m[0].startsWith(' ')?1:0);out+=line.slice(start,pos).trimEnd()+'\n';start=pos;}
      return (out+line.slice(start)).trim();
    }
    // Identificar instrucciones sucesivas sin cambiar sus palabras.
    return line.replace(/([.!?])\s+(?=(?:Abre|Selecciona|Pulsa|Presiona|Escribe|Introduce|Completa|Elige|Guarda|Confirma|Después|Luego|A continuación)\b)/g,'$1\n\n');
  }).join('\n');
}
const IA_ROUTES=Object.freeze({
  inicio:{label:'Ir al resumen de trabajo',href:'https://gestion.scad.mx/#/inicio'},
  proyectos:{label:'Ir a Proyectos',href:'https://gestion.scad.mx/#/'},
  programacion:{label:'Ir a Programación',href:'https://gestion.scad.mx/#/programacion'},
  seguimientos:{label:'Ir a Seguimientos',href:'https://gestion.scad.mx/#/seguimientos'}
});
function approvedLinks(sources,access){
  if(access!=='AUTHENTICATED')return [];
  const keys=new Set();
  for(const s of Array.isArray(sources)?sources:[]){
    const t=s?.title;
    if(t==='Temas de ayuda para usuarios autenticados de GESTIÓN'||t==='Navegar por GESTIÓN') ['inicio','proyectos','programacion','seguimientos'].forEach(k=>keys.add(k));
    else if(t==='Consultar el resumen de trabajo'||t==='Actualizar información y perfil')keys.add('inicio');
    else if(['Consultar proyectos','Filtrar por proyectos','Vistas de tarjetas, tabla y reporte por hitos','Estatus de los proyectos','Abrir el expediente y la ficha','Consultar requerimientos','Qué es la parrilla y categorías de requerimientos','Filtrar y buscar requerimientos','Consultar y marcar hitos','Exportar reportes de proyectos'].includes(t))keys.add('proyectos');
    else if(['Consultar seguimientos','Banderas de seguimiento y alertas','Exportar requerimientos y seguimientos'].includes(t))keys.add('seguimientos');
    else if(['Consultar actividades programadas','Programar una actividad','Editar o eliminar una actividad','Participación y visibilidad de actividades','Registrar seguimiento de una actividad','Elaborar y guardar una minuta','Adjuntar documentos a una minuta','Marcar cumplida y cerrar una actividad','Exportar actividad o minuta a PDF','Enviar actividad a Google Calendar'].includes(t))keys.add('programacion');
  }
  return [...keys].slice(0,4).map(k=>({id:k,...IA_ROUTES[k]}));
}
function renderIaAnswer(container,answer,links=[],onNavigate){
  const doc=container.ownerDocument;
  const create=(tag,text)=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
  // Solo negritas / énfasis declarativo; sin interpretar HTML ni href procedentes del texto.
  function inline(el,text){
    const re=/\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;let offset=0;
    for(const m of text.matchAll(re)){el.append(doc.createTextNode(text.slice(offset,m.index)),create(m[1]?'strong':'em',m[1]||m[2]));offset=m.index+m[0].length;}
    el.append(doc.createTextNode(text.slice(offset)));
  }
  const body=create('div');body.className='ia-rich';
  const lines=formatAnswerText(answer).split('\n');let list=null,paragraph=null;
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(!line){list=null;paragraph=null;continue;}
    const match=/^(?:(\d{1,2})\.\s+|[-•]\s+)(.+)$/.exec(line);
    const heading=/^#{1,4}\s+(.+)$/.exec(line);
    // Tabla Markdown compacta: solo filas delimitadas y separador explícito.
    const cells=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim());
    if(line.startsWith('|')&&lines[i+1]?.trim().startsWith('|')&&cells(lines[i+1]).every(v=>/^:?-{3,}:?$/.test(v))){
      const table=create('table'),head=create('thead'),tr=create('tr'),cols=cells(line);
      if(cols.length>=2&&cols.length<=6){
        for(const c of cols){const th=create('th');th.scope='col';inline(th,c);tr.append(th);}head.append(tr);table.append(head);const tb=create('tbody');i++;
        while(lines[i+1]?.trim().startsWith('|')&&cells(lines[i+1]).length===cols.length){const row=create('tr');for(const c of cells(lines[++i])){const td=create('td');inline(td,c);row.append(td);}tb.append(row);}
        table.append(tb);const wrapper=create('div');wrapper.className='ia-table-wrap';wrapper.append(table);body.append(wrapper);list=null;paragraph=null;continue;
      }
    }
    if(match){const tag=match[1]?'ol':'ul';if(!list||list.localName!==tag){list=create(tag);if(match[1]&&Number(match[1])!==1)list.start=Number(match[1]);body.append(list);}const li=create('li');const lead=/^([^:*]{2,45}):\s+(.+)$/.exec(match[2]);if(lead){li.append(create('strong',lead[1]+': '));inline(li,lead[2]);}else inline(li,match[2]);list.append(li);paragraph=null;}
    else if(heading){const h=create('h4');inline(h,heading[1]);body.append(h);list=null;paragraph=null;}
    else {list=null;if(!paragraph){paragraph=create('p');body.append(paragraph);}else paragraph.append(create('br'));inline(paragraph,line);}
  }
  container.append(body);
  const valid=[];for(const item of Array.isArray(links)?links:[]){const route=IA_ROUTES[item?.id];if(route&&item.href===route.href&&!valid.some(v=>v.href===route.href))valid.push(route);}
  if(valid.length){const nav=create('div');nav.className='ia-links';nav.append(create('strong','Accesos directos'));for(const route of valid){const a=create('a',route.label);a.href=route.href;
    if(onNavigate)a.addEventListener('click',e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();onNavigate(route.href);}});else{a.target='_blank';a.rel='noopener noreferrer';}
    nav.append(a);}container.append(nav);}
}

const button=document.getElementById('scadIaOpen');
const dialog=document.createElement('dialog');
dialog.id='scadIaChat';dialog.className='scad-ia';dialog.setAttribute('aria-labelledby','scadIaTitle');
dialog.innerHTML=`<header><div><strong id="scadIaTitle">Asistente IA</strong><small>GESTIÓN · v0.1.1</small></div><button type="button" class="scad-ia-close" aria-label="Cerrar chat">×</button></header>
<div class="scad-ia-messages" role="log" aria-live="polite"></div>
<div class="scad-ia-support" hidden></div>
<form><label for="scadIaQuestion">Tu consulta</label><textarea id="scadIaQuestion" maxlength="800" rows="2" placeholder="¿En qué te puedo ayudar?" disabled></textarea><div class="scad-ia-actions"><button type="button" class="scad-ia-clear">Nueva conversación</button><button type="submit" class="scad-ia-send" disabled>Enviar</button></div><small>No incluyas datos personales ni información de tu organización. Las consultas sin respuesta pueden registrarse para mejorar la ayuda.</small></form>`;
document.body.append(dialog);
const log=dialog.querySelector('.scad-ia-messages'),form=dialog.querySelector('form'),question=dialog.querySelector('textarea'),send=dialog.querySelector('.scad-ia-send'),support=dialog.querySelector('.scad-ia-support');
let previous='',session='',generation=0,enabled=false,busy=false,channels={};
function message(role,text,sources=[],links=[]){
 const div=document.createElement('div');div.className='scad-ia-message '+role;if(role==='assistant')renderIaAnswer(div,text,links,href=>{dialog.close();location.hash=new URL(href).hash;});else div.textContent=text;
 if(sources.length){const small=document.createElement('small');small.textContent='Fuente: '+sources.map(s=>s.title).filter(Boolean).join(' · ');div.append(small);}
 log.append(div);log.scrollTop=log.scrollHeight;
}
function setInput(){question.disabled=!enabled||busy;send.disabled=!enabled||busy||!question.value.trim();}
function reset(){generation++;previous='';enabled=false;busy=false;channels={};log.replaceChildren();support.replaceChildren();support.hidden=true;question.value='';setInput();}
async function token(){if(hasToken()){await refreshToken();const t=authToken();if(!t)throw Error('Tu sesión terminó. Inicia sesión nuevamente.');return t;}return '';}
async function request(action,t,q=''){
 const r=await fetch(API_BASE+'/scadIaGestion',{method:'POST',mode:'cors',cache:'no-store',credentials:'omit',headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:JSON.stringify({action,question:q,previousQuestion:previous})});
 const data=await r.json().catch(()=>({}));if(!r.ok||!data.ok)throw Error(data.mensaje||'No fue posible conectar con el asistente.');return data;
}
function showSupport(){
 support.replaceChildren();const title=document.createElement('span');title.textContent='Atención humana:';support.append(title);
 // El WhatsApp existente de GESTIÓN es el respaldo mientras SYS no tenga un canal configurado.
 const wa=channels.whatsapp||'524611980019';
 const link=document.createElement('a');link.href='https://wa.me/'+wa+'?text='+encodeURIComponent('Hola, necesito asistencia con la app GESTIÓN.');link.target='_blank';link.rel='noopener noreferrer';link.textContent='WhatsApp';support.append(link);
 if(channels.email){const email=document.createElement('a');email.href='mailto:'+channels.email+'?subject='+encodeURIComponent('Asistencia GESTIÓN');email.textContent='Correo';support.append(email);}
 support.hidden=false;
}
async function start(){
 reset();const gen=generation;message('assistant','Conectando con el asistente…');
 try{
  const t=await token();if(gen!==generation)return;session=t;
  const d=await request('status',t);if(gen!==generation||authToken()!==t)return;
  log.replaceChildren();enabled=d.enabled===true;channels=d.channels||{};
  question.maxLength=Math.min(800,d.maxInputChars||800);
  message('assistant',enabled?'Hola. Puedo ayudarte a conocer GESTIÓN y utilizar sus funciones. ¿Qué necesitas?':'El asistente aún no está habilitado. Puedes solicitar atención humana.');
  if(!enabled)showSupport();
 }catch(e){if(gen!==generation)return;log.replaceChildren();message('assistant',e.message||'No fue posible conectar.');showSupport();}
 finally{if(gen===generation)setInput();}
}
button.addEventListener('click',()=>{if(!dialog.open){dialog.showModal();start();}});
dialog.querySelector('.scad-ia-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{reset();session='';button.focus();});
dialog.querySelector('.scad-ia-clear').addEventListener('click',start);
question.addEventListener('input',setInput);
question.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!send.disabled)form.requestSubmit();}});
form.addEventListener('submit',async e=>{
 e.preventDefault();if(!enabled||busy||!question.value.trim())return;
 const q=question.value.trim(),gen=generation;busy=true;setInput();
 try{
  const t=await token();if(gen!==generation)return;if(t!==session){await start();return;}
  message('user',q);question.value='';support.hidden=true;
  const d=await request('ask',t,q);if(gen!==generation)return;if(authToken()!==t){await start();return;}
  if(!d.enabled){enabled=false;message('assistant','El asistente se deshabilitó.');showSupport();return;}
  channels=d.channels||{};message('assistant',d.answer||'No dispongo de información suficiente.',d.sources||[],d.outcome==='ANSWERED'&&d.access==='AUTHENTICATED'?(d.links??approvedLinks(d.sources,d.access)):[]);
  if(d.outcome==='ANSWERED')previous=q;else{previous='';showSupport();}
 }catch(e){if(gen===generation){message('assistant',e.message||'No fue posible responder.');showSupport();}}
 finally{if(gen===generation){busy=false;setInput();if(dialog.open&&enabled)question.focus();}}
});
// Detectar cierre/cambio de sesión mientras el diálogo está abierto y borrar contenido anterior.
window.addEventListener('storage',()=>{if(dialog.open&&authToken()!==session)start();});
document.addEventListener('visibilitychange',()=>{if(dialog.open&&document.visibilityState==='visible'&&authToken()!==session)start();});
