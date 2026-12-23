// SCaD · Asistente IA en GESTIÓN · v0.1.0
import { API_BASE, authToken, hasToken, refreshToken } from './auth.js';
const button=document.getElementById('scadIaOpen');
const dialog=document.createElement('dialog');
dialog.id='scadIaChat';dialog.className='scad-ia';dialog.setAttribute('aria-labelledby','scadIaTitle');
dialog.innerHTML=`<header><div><strong id="scadIaTitle">Asistente IA</strong><small>GESTIÓN</small></div><button type="button" class="scad-ia-close" aria-label="Cerrar chat">×</button></header>
<div class="scad-ia-messages" role="log" aria-live="polite"></div>
<div class="scad-ia-support" hidden></div>
<form><label for="scadIaQuestion">Tu consulta</label><textarea id="scadIaQuestion" maxlength="800" rows="2" placeholder="¿En qué te puedo ayudar?" disabled></textarea><div class="scad-ia-actions"><button type="button" class="scad-ia-clear">Nueva conversación</button><button type="submit" class="scad-ia-send" disabled>Enviar</button></div><small>No incluyas datos personales ni información de tu organización. Las consultas sin respuesta pueden registrarse para mejorar la ayuda.</small></form>`;
document.body.append(dialog);
const log=dialog.querySelector('.scad-ia-messages'),form=dialog.querySelector('form'),question=dialog.querySelector('textarea'),send=dialog.querySelector('.scad-ia-send'),support=dialog.querySelector('.scad-ia-support');
let previous='',session='',generation=0,enabled=false,busy=false,channels={};
function message(role,text,sources=[]){
 const div=document.createElement('div');div.className='scad-ia-message '+role;div.textContent=text;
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
  channels=d.channels||{};message('assistant',d.answer||'No dispongo de información suficiente.',d.sources||[]);
  if(d.outcome==='ANSWERED')previous=q;else{previous='';showSupport();}
 }catch(e){if(gen===generation){message('assistant',e.message||'No fue posible responder.');showSupport();}}
 finally{if(gen===generation){busy=false;setInput();if(dialog.open&&enabled)question.focus();}}
});
// Detectar cierre/cambio de sesión mientras el diálogo está abierto y borrar contenido anterior.
window.addEventListener('storage',()=>{if(dialog.open&&authToken()!==session)start();});
document.addEventListener('visibilitychange',()=>{if(dialog.open&&document.visibilityState==='visible'&&authToken()!==session)start();});
