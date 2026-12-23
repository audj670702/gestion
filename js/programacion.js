import { alcanceTexto } from "./programacionAlcance.js?v=0.16.15";
// SCaD Gestión · Programación · v0.6.2 (filtros de consulta unificados)
// Modelo NEXUS (schedule.js) extendido, compatible hacia atrás:
//   origen  ADM (requerida, la captura el ADM)  |  USUARIO (propia del colaborador, ligada a un proyecto)
//   estado  PROGRAMADA | CUMPLIDA   (sin estado = sólo informativa, como en NEXUS)
// Este módulo sólo presenta (calendario, lista, filtros). Al tocar una actividad emite
// data-actividad="<id>"; el detalle y las acciones viven en app.js.

let ctx = null;
let vista = "calendario";
let periodo = "mes";
let filtrosAbiertos = false;
let seleccionFiltros = {origen:new Set(),tipo:new Set(),proyecto:new Set(),participante:new Set(),visibilidad:new Set()};
let resumenActivo="todas", filtroFecha="todas", desde="", hasta="";
let q = "";
let cursor = new Date();
const fechaLocal = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sumaDias = (d,n) => new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const lunesDe = d => sumaDias(d,-((d.getDay()+6)%7));
const fechaDeClave = k => { const [y,m,d]=k.split("-").map(Number); return new Date(y,m-1,d); };
let caja = null;
let opciones = {};
let firmaFiltros='';
let destino = '';
const iconos = {
 calendario:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 11h18M7 15h2M13 15h2"/>',
 lista:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
 lupa:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 limpiar:'<path d="m6 6 12 12M18 6 6 18"/>',
 anterior:'<path d="m15 5-7 7 7 7"/>', siguiente:'<path d="m9 5 7 7-7 7"/>',
 proxima:'<path d="m5 5 10 7-10 7zM19 5v14"/>',
 todas:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 requerida:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>',
 propia:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'
};
const icono = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconos[k] || ''}</svg>`;
function proximaActividad(L, ahora = new Date()) {
  return L.filter(a => !cumplida(a) && inicio(a).getTime() >= ahora.getTime()).sort((a,b) => inicio(a)-inicio(b))[0] || null;
}
function gruposResumen(L, ahora=new Date()) {
  return {todas:L,hoy:deHoy({actividades:L}),proximas:L.filter(a=>!cumplida(a)&&inicio(a).getTime()>=ahora.getTime()),pendientes:L.filter(sinCumplir)};
}
function pintarResumen(L) {
  const grupos=gruposResumen(L);
  return [['todas','Todas'],['hoy','Hoy'],['proximas','Próximas'],['pendientes','Sin cumplir']].map(([k,t])=>`<button type="button" data-prg-resumen="${k}" class="prg-resumen-op ${resumenActivo===k?'on':''} ${k==='pendientes'?'pendientes':''}" aria-pressed="${resumenActivo===k}"><b>${grupos[k].length}</b><span>${t}</span></button>`).join('');
}
function pintarNavegacion(L) {
  const lunes=lunesDe(cursor), domingo=sumaDias(lunes,6);
  const f=d=>d.toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
  const rotulo=periodo==='mes'?cursor.toLocaleDateString('es-MX',{month:'long',year:'numeric'}):periodo==='semana'?f(lunes)+' – '+f(domingo):cursor.toLocaleDateString('es-MX',{dateStyle:'full'});
  const unidad={mes:'Mes',semana:'Semana',dia:'Día'}[periodo];
  const proxima=proximaActividad(L);
  return `<div class="prg-mes"><div class="prg-periodo" role="group" aria-label="Período del calendario">${[['mes','Mes'],['semana','Semana'],['dia','Día']].map(([k,t])=>`<button type="button" data-prg-periodo="${k}" class="${periodo===k?'on':''}" aria-pressed="${periodo===k}">${t}</button>`).join('')}</div><div class="prg-mes-rotulo"><button type="button" class="btn sm prg-icon-btn" data-prg-mes="-1" aria-label="${unidad} anterior">${icono('anterior')}</button><strong>${esc(rotulo.replace(/^./,c=>c.toUpperCase()))}</strong><button type="button" class="btn sm prg-icon-btn" data-prg-mes="1" aria-label="${unidad} siguiente">${icono('siguiente')}</button></div>
    <div class="prg-mes-acciones"><button type="button" class="btn sm" data-prg-hoy>Hoy</button><button type="button" class="btn sm" data-prg-proxima ${proxima?'':'disabled'} aria-label="Siguiente actividad" title="${proxima?'Ir a la próxima actividad según los filtros':'No hay próximas actividades con estos filtros'}">${icono('proxima')}<span>Siguiente</span></button></div></div>`;
}

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = v => String(v ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const actividades = c => Array.isArray(c?.actividades) ? c.actividades : (Array.isArray(c?.programacion) ? c.programacion : []);
const lista = () => actividades(ctx);
export const inicio = a => new Date(a?.inicio || a?.fechaInicio || a?.fecha || a?.start || "");
export const fin = a => (a?.fin || a?.fechaFin || a?.end) ? new Date(a.fin || a.fechaFin || a.end) : null;
export const titulo = a => String(a?.titulo || a?.nombre || a?.actividad || "Actividad");
export const tipoDe = a => String(a?.tipoActividad || a?.tipo || a?.categoria || "Actividad").trim() || "Actividad";
export const lugar = a => String(a?.ubicacion || a?.lugar || "");
export const detalle = a => String(a?.descripcion || a?.detalle || "");
export const todoDia = a => a?.todoElDia === true || a?.allDay === true;
export const origenDe = a => String(a?.origen || "").toUpperCase() === "USUARIO" ? "USUARIO" : "ADM";
export const cumplida = a => String(a?.estado || "").toUpperCase() === "CUMPLIDA";
export const programada = a => String(a?.estado || "").toUpperCase() === "PROGRAMADA";
// Sin cumplir: programada y ya pasó su término (o su día, si es de todo el día).
export function sinCumplir(a) {
  if (!programada(a)) return false;
  const f = fin(a), s = inicio(a);
  const limite = f && !Number.isNaN(f.getTime()) ? f : (todoDia(a) ? new Date(s.getFullYear(), s.getMonth(), s.getDate() + 1) : s);
  return !Number.isNaN(limite.getTime()) && limite < new Date();
}
export const idDe = a => { const i = lista().indexOf(a); return String(a?.id || a?._id || `i${i}`); };
export const buscarActividad = (id, fechaOcurrencia = "") => lista().find(a =>
  idDe(a) === String(id) && (!fechaOcurrencia || inicio(a).getTime() === Date.parse(fechaOcurrencia))
) || null;
const diaClave = d => Number.isNaN(d?.getTime?.()) ? "" : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const hora = a => { if (todoDia(a)) return "Todo el día"; const d = inicio(a); return Number.isNaN(d.getTime()) ? "" : d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }); };
export const colorDe = a => (/^#[0-9a-f]{6}$/i.test(String(a?.color || "")) ? a.color : colorTipo(tipoDe(a)));
export function colorTipo(t) { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return `hsl(${h % 360} 58% 42%)`; }
const clases = a => [origenDe(a) === "USUARIO" ? "propia" : "", cumplida(a) ? "hecha" : "", sinCumplir(a) ? "vencida" : ""].join(" ");
const marca = a => cumplida(a) ? `<em class="ok">✓</em>` : sinCumplir(a) ? `<em class="bad">!</em>` : "";

export function setContexto(c) { ctx = c; }

// Actividades que ocurren hoy (también las de varios días que siguen en curso).
export function deHoy(c) {
  const h = new Date(), ini = new Date(h.getFullYear(), h.getMonth(), h.getDate()).getTime(), finDia = ini + 86400000;
  return actividades(c).filter(a => {
    const s = inicio(a).getTime(); if (Number.isNaN(s)) return false;
    const fe = fin(a), f = fe && !Number.isNaN(fe.getTime()) ? fe.getTime() : s;
    return s < finDia && f >= ini;
  }).sort((a, b) => inicio(a) - inicio(b));
}

// Lista agrupada por día (sección Programación y agenda del proyecto).
export function listaHtml(L, vacio = "Aún no hay actividades programadas.") {
  if (!L.length) return `<div class="empty">${vacio}</div>`;
  let ult = "";
  return `<div class="prg-lista">${L.map(a => {
    const d = inicio(a), k = diaClave(d);
    const cab = k !== ult ? (ult = k, `<div class="prg-ldia">${esc(Number.isNaN(d.getTime()) ? "Sin fecha" : d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined }))}</div>`) : "";
    const sub = [origenDe(a) === "USUARIO" ? "Propia" : "Requerida", tipoDe(a), (a.proyectos||[]).map(p=>p.folio).join(', ') || a.proyectoFolio, alcanceTexto(a.gestionProgramacion), lugar(a)].filter(Boolean).join(" · ");
    return cab + `<button type="button" class="prg-item ${clases(a)}" data-actividad="${esc(idDe(a))}" data-actividad-inicio="${Number.isNaN(d.getTime()) ? "" : esc(d.toISOString())}"><span class="prg-hora">${esc(hora(a))}</span><i style="--c:${colorDe(a)}"></i><span class="prg-copy"><b>${marca(a)}${esc(titulo(a))}</b><span>${esc(sub)}</span></span><span class="muted">›</span></button>`;
  }).join("")}</div>`;
}

function coincideFecha(a) {
  if(filtroFecha==='todas')return true;
  const h=fechaLocal(new Date()), s=inicio(a);
  if(!Number.isFinite(s.getTime()))return false;
  const f=fin(a), termino=f&&Number.isFinite(f.getTime())?Math.max(s.getTime(),f.getTime()):s.getTime();
  let aPartir=null, antesDe=null;
  if(filtroFecha==='hoy'){aPartir=h;antesDe=sumaDias(h,1);}
  if(filtroFecha==='semana'){aPartir=lunesDe(h);antesDe=sumaDias(aPartir,7);}
  if(filtroFecha==='mes'){aPartir=new Date(h.getFullYear(),h.getMonth(),1);antesDe=new Date(h.getFullYear(),h.getMonth()+1,1);}
  if(filtroFecha==='personalizado'){
    if(desde&&hasta&&desde>hasta)return false;
    if(desde)aPartir=fechaDeClave(desde);
    if(hasta)antesDe=sumaDias(fechaDeClave(hasta),1);
  }
  return (!aPartir||termino>=aPartir.getTime())&&(!antesDe||s.getTime()<antesDe.getTime());
}
function coincideVisibilidad(a,k){
  const v=a.gestionProgramacion?.visibilidad;
  return k==='TODOS'?v?.todos:k==='PROYECTO'?v?.porProyecto:k==='ESPECIFICA'?(v?.usuariosIds?.length||v?.instanciasIds?.length):v?.roles?.includes(k);
}
function filtradasBase() {
  const n=norm(q), F=seleccionFiltros;
  const coincide=(set,fn)=>!set.size||[...set].some(fn);
  return lista().filter(a=>{
    const proyectos=(a.proyectosIds||[a.proyectoId].filter(Boolean)).map(String);
    return coincide(F.proyecto,k=>k==='SIN'?!proyectos.length:proyectos.includes(k))
      && coincide(F.participante,k=>(a.participantes||[]).some(p=>String(p.id)===k))
      && coincide(F.visibilidad,k=>coincideVisibilidad(a,k))
      && coincide(F.tipo,k=>tipoDe(a)===k) && coincide(F.origen,k=>origenDe(a)===k)
      && coincideFecha(a)
      && (!n||norm([titulo(a),tipoDe(a),lugar(a),detalle(a),a.proyectoFolio,a.proyectoNombre,(a.proyectos||[]).map(p=>[p.folio,p.nombre].join(" ")).join(" "),(a.participantes||[]).map(p=>p.nombre).join(" "),alcanceTexto(a.gestionProgramacion)].join(" ")).includes(n));
  }).slice().sort((a,b)=>inicio(a)-inicio(b));
}
function filtradas(base=filtradasBase()) { return gruposResumen(base)[resumenActivo]||base; }
function limpiarFiltros(){
  Object.values(seleccionFiltros).forEach(s=>s.clear());resumenActivo="todas";filtroFecha="todas";desde="";hasta="";q="";destino="";
  caja.querySelector('#prgBuscar').value='';
  caja.querySelectorAll('[data-prg-busca-opcion]').forEach(el=>{el.value='';filtrarOpciones(el);});
}
function opcionesFiltros(){
  const proys=[...new Map(lista().flatMap(a=>a.proyectos||[]).filter(p=>p.id!=null).map(p=>[String(p.id),p])).values()];
  const parts=[...new Map(lista().flatMap(a=>a.participantes||[]).filter(p=>p.id!=null).map(p=>[String(p.id),p])).values()];
  return [
    ['origen','Origen',[['ADM','Requeridas'],['USUARIO','Propias']]],
    ['tipo','Tipo de actividad',[...new Set(lista().map(tipoDe))].sort((a,b)=>a.localeCompare(b,'es')).map(t=>[t,t])],
    ['proyecto','Proyecto',[['SIN','Sin proyecto'],...proys.map(p=>[String(p.id),[p.folio,p.nombre].filter(Boolean).join(' · ')||String(p.id)])]],
    ['participante','Participante',parts.map(p=>[String(p.id),p.nombre||String(p.id)])],
    ['visibilidad','Visibilidad',[['TODOS','Toda la organización'],['PROYECTO','Por proyecto'],['DIRECCION','Dirección'],['OPERACION','Operación'],['INSTANCIA','Instancia'],['ESPECIFICA','Selección específica']]]
  ];
}
function filtroHtml([k,label,items]){
  return `<div class="prg-campo-filtro"><span id="prg-label-${k}" class="prg-filtro-label">${label}</span><details class="prg-multi" data-prg-multi="${k}"><summary aria-labelledby="prg-label-${k} prg-valor-${k}"><span id="prg-valor-${k}">Todos</span><i aria-hidden="true"></i></summary><div class="prg-multi-pop"><div class="prg-multi-tools"><button type="button" data-prg-limpiar-campo="${k}">Limpiar selección (todos)</button></div>${items.length>5?`<input type="search" data-prg-busca-opcion aria-label="Buscar ${label.toLowerCase()}" placeholder="Buscar…" autocomplete="off">`:''}<div class="prg-multi-opciones">${items.map(([v,t])=>`<label data-prg-opcion="${esc(norm(t))}"><input type="checkbox" data-prg-check="${k}" value="${esc(v)}"><span>${esc(t)}</span></label>`).join('')||'<span class="prg-sin-opciones">Sin opciones disponibles</span>'}</div></div></details></div>`;
}
function filtrarOpciones(el){
  const pop=el.closest('.prg-multi-pop');if(!pop)return;
  pop.querySelectorAll('[data-prg-opcion]').forEach(o=>o.hidden=!o.dataset.prgOpcion.includes(norm(el.value)));
}
function pintarFiltros(){
  const grupos=opcionesFiltros(), firma=JSON.stringify(grupos);
  if(firma!==firmaFiltros){
    caja.querySelector('#prgCampos').innerHTML=grupos.map(filtroHtml).join('')+`<label class="prg-campo-filtro"><span class="prg-filtro-label">Período</span><select id="prgFecha" aria-label="Período"><option value="todas">Todas las fechas</option><option value="hoy">Hoy</option><option value="semana">Esta semana</option><option value="mes">Este mes</option><option value="personalizado">Personalizado</option></select></label><div class="prg-rango" id="prgRango" hidden><label class="prg-campo-filtro"><span class="prg-filtro-label">Desde</span><input type="date" id="prgDesde"></label><label class="prg-campo-filtro"><span class="prg-filtro-label">Hasta</span><input type="date" id="prgHasta"></label><span id="prgFechaError" role="alert" hidden>La fecha Desde debe ser anterior o igual a Hasta.</span></div>`;
    firmaFiltros=firma;
  }
  for(const [k,,items] of grupos){
    const set=seleccionFiltros[k], dd=caja.querySelector(`[data-prg-multi="${k}"]`), valor=caja.querySelector(`#prg-valor-${k}`);
    const nombre=items.find(([v])=>set.has(v))?.[1];
    valor.textContent=!set.size?'Todos':set.size===1?(nombre||'1 seleccionado'):`${set.size} seleccionados`;
    dd.classList.toggle('activo',set.size>0);
    dd.querySelectorAll('[data-prg-check]').forEach(el=>el.checked=set.has(el.value));
  }
  caja.querySelector('#prgFecha').value=filtroFecha;
  caja.querySelector('#prgDesde').value=desde;
  caja.querySelector('#prgHasta').value=hasta;
  caja.querySelector('#prgRango').hidden=filtroFecha!=='personalizado';
  caja.querySelector('#prgFechaError').hidden=!(filtroFecha==='personalizado'&&desde&&hasta&&desde>hasta);
}
function moverCursorAlFiltro(){
  const h=fechaLocal(new Date());
  if(filtroFecha==='hoy'||resumenActivo==='hoy')cursor=h;
  else if(filtroFecha==='semana')cursor=h;
  else if(filtroFecha==='mes')cursor=h;
  else if(filtroFecha==='personalizado'&&desde&&(!hasta||desde<=hasta))cursor=fechaDeClave(desde);
  else if(filtroFecha==='personalizado'&&hasta&&!desde)cursor=fechaDeClave(hasta);
  if(resumenActivo==='proximas'||resumenActivo==='pendientes'){
    const L=filtradas(), a=resumenActivo==='proximas'?L[0]:L[L.length-1];
    if(a&&Number.isFinite(inicio(a).getTime()))cursor=fechaLocal(inicio(a));
  }
}

function pintarCalendario() {
  const L=filtradas(), y=cursor.getFullYear(), m=cursor.getMonth(), primero=new Date(y,m,1);
  const hoy=diaClave(new Date()), seleccion=diaClave(cursor);
  // Las actividades que abarcan varios días se muestran también en los días que alcanzan;
  // la identidad y la fecha de ocurrencia originales no cambian.
  const itemsDia=fecha=>{const ini=fechaLocal(fecha).getTime(), finDia=sumaDias(fechaLocal(fecha),1).getTime();return L.filter(a=>{const s=inicio(a).getTime(),f=fin(a);const e=f&&Number.isFinite(f.getTime())?Math.max(s,f.getTime()):s;return Number.isFinite(s)&&s<finDia&&e>=ini;});};
  const detalleDia=fecha=>{
    const k=diaClave(fecha), items=itemsDia(fecha);
    return `<section class="prg-detalle-dia"><div class="prg-detalle-cab"><strong>${esc(fecha.toLocaleDateString('es-MX',{dateStyle:'full'}))}</strong>${opciones.puedeProgramar?`<button class="btn pri sm" type="button" data-programar-fecha="${k}">+ Programar</button>`:''}</div>${listaHtml(items,'No hay actividades para esta fecha.')}</section>`;
  };
  if(periodo==='dia')return detalleDia(cursor);
  const dias=periodo==='mes'?new Date(y,m+1,0).getDate():7;
  const desfase=periodo==='mes'?(primero.getDay()+6)%7:0;
  const base=periodo==='mes'?primero:lunesDe(cursor);
  const celdas=Array.from({length:desfase},()=>'<div class="prg-dia vacio" aria-hidden="true"></div>');
  for(let i=0;i<dias;i++){
    const fecha=sumaDias(base,i),k=diaClave(fecha),items=itemsDia(fecha);
    const etiqueta=fecha.toLocaleDateString('es-MX',{dateStyle:'full'});
    const limite=periodo==='mes'?2:items.length;
    const eventos=items.slice(0,limite).map(a=>`<button type="button" class="prg-ev ${clases(a)}" style="--c:${colorDe(a)}" data-actividad="${esc(idDe(a))}" data-prg-fecha="${esc(inicio(a).toISOString())}" title="${esc(hora(a)+' · '+titulo(a))}"><small>${esc(hora(a))}</small><b>${marca(a)}${esc(titulo(a))}</b></button>`).join('');
    celdas.push(`<div class="prg-dia ${k===hoy?'hoy':''} ${k===seleccion?'seleccion':''} ${destino&&k===diaClave(new Date(destino))?'proxima':''}"><div class="prg-dia-cab"><button type="button" class="prg-num prg-seleccionar-dia" data-prg-dia="${k}" aria-label="Consultar ${esc(etiqueta)}" aria-pressed="${k===seleccion}" ${k===hoy?'aria-current="date"':''}>${fecha.getDate()}</button>${opciones.puedeProgramar?`<button type="button" class="prg-num prg-dia-programar" data-programar-fecha="${k}" aria-label="Programar el ${esc(etiqueta)}" title="Programar el ${esc(etiqueta)}"><span aria-hidden="true">+</span></button>`:''}</div>${eventos}${items.length>limite?`<button class="prg-mas" type="button" data-prg-dia="${k}">+${items.length-limite} más</button>`:''}</div>`);
  }
  while(celdas.length%7)celdas.push('<div class="prg-dia vacio" aria-hidden="true"></div>');
  return `<div class="prg-calendario prg-cal-${periodo}"><div class="prg-sem"><span>LUN</span><span>MAR</span><span>MIÉ</span><span>JUE</span><span>VIE</span><span>SÁB</span><span>DOM</span></div><div class="prg-grid">${celdas.join('')}</div></div>${detalleDia(cursor)}`;
}

function pintarListado(L) {
  if(!L.length)return listaHtml(L,'No hay actividades para este criterio.');
  return `<div class="prg-tabla-wrap"><table class="prg-tabla"><thead><tr><th>Fecha y hora</th><th>Actividad</th><th>Tipo</th><th>Estado</th></tr></thead><tbody>${L.map(a=>{const d=inicio(a),id=esc(idDe(a)),fecha=Number.isNaN(d.getTime())?'':esc(d.toISOString());return `<tr><td>${esc(Number.isNaN(d.getTime())?'Sin fecha':d.toLocaleDateString('es-MX'))}<small>${esc(hora(a))}</small></td><td><button type="button" class="prg-tabla-actividad" data-actividad="${id}" data-actividad-inicio="${fecha}">${esc(titulo(a))}</button></td><td>${esc(tipoDe(a))}</td><td>${cumplida(a)?'Cumplida':sinCumplir(a)?'Sin cumplir':programada(a)?'Programada':'—'}</td></tr>`;}).join('')}</tbody></table></div>`;
}

function pintar() {
  pintarFiltros();
  const base=filtradasBase(), L=filtradas(base);
  caja.querySelector('#prgLimpiar').hidden=!q;
  caja.querySelector('#prgFiltros').hidden=!filtrosAbiertos;
  const n=Object.values(seleccionFiltros).filter(s=>s.size).length+Number(filtroFecha!=='todas');
  const b=caja.querySelector('[data-prg-filtros]');
  b.setAttribute('aria-expanded',String(filtrosAbiertos));
  caja.querySelector('#prgFiltrosTexto').textContent='Filtros'+(n?' ('+n+')':'');
  caja.querySelector('#prgResumen').innerHTML=pintarResumen(base);
  caja.querySelector('#prgNavegacion').hidden=vista!=='calendario';
  caja.querySelector('#prgNavegacion').innerHTML=pintarNavegacion(L);
  caja.querySelectorAll('[data-prg-vista]').forEach(b=>(b.classList.toggle('on',b.dataset.prgVista===vista),b.setAttribute('aria-pressed',String(b.dataset.prgVista===vista))));
  caja.querySelector('#prgCuerpo').innerHTML=vista==='calendario'?pintarCalendario():vista==='listado'?pintarListado(L):listaHtml(L,lista().length?'No hay actividades para este criterio.':'Aún no hay actividades programadas.');
}

// Pinta la sección en el contenedor. opciones.puedeProgramar muestra «+ Programar» (data-programar).
export function abrirProgramacion(contenedor, contexto, opc = {}) {
  ctx = contexto; caja = contenedor; opciones = opc;
  const h = new Date(); cursor = fechaLocal(h);
  Object.values(seleccionFiltros).forEach(s=>s.clear());firmaFiltros="";resumenActivo="todas";filtroFecha="todas";desde="";hasta="";
  vista="calendario";periodo="mes";filtrosAbiertos=false;q="";destino="";
  caja.innerHTML = `<section class="hero prg-hero"><div class="row"><h1>Programación</h1>${opc.puedeProgramar ? `<button type="button" class="btn pri sm" data-programar="">+ Programar</button>` : ""}</div></section>
    <nav class="prg-vistas" role="group" aria-label="Modo de vista"><button type="button" data-prg-vista="lista">${icono('lista')} Agenda</button><button type="button" data-prg-vista="calendario">${icono('calendario')} Calendario</button><button type="button" data-prg-vista="listado">${icono('todas')} Listado</button></nav>
    <div class="prg-controles prg-consulta"><div class="prg-resumen" id="prgResumen" role="group" aria-label="Filtrar por resumen de actividades"></div><div class="prg-herramientas">
      <div class="prg-busqueda">${icono('lupa')}<input type="search" id="prgBuscar" aria-label="Buscar actividades" placeholder="Buscar actividad, tipo, proyecto o lugar…" autocomplete="off" enterkeyhint="search"><button type="button" id="prgLimpiar" data-prg-limpiar aria-label="Limpiar búsqueda" title="Limpiar búsqueda" hidden>${icono('limpiar')}</button></div>
    <button class="btn sm prg-filtros-btn" type="button" data-prg-filtros aria-controls="prgFiltros" aria-expanded="false"><span id="prgFiltrosTexto">Filtros</span><span class="prg-flecha" aria-hidden="true"></span></button>
    <button class="btn sm prg-limpiar-global" type="button" data-prg-limpiar-todo>${icono('limpiar')}<span>Limpiar filtros</span></button></div>
    <div id="prgFiltros" hidden><div id="prgCampos"></div></div></div>
    <div id="prgNavegacion"></div><section id="prgCuerpo"></section>`;
  pintar();
}

// Vuelve a pintar conservando vista, mes y filtros (tras guardar o cumplir).
export function repintarProgramacion(contexto) {
  ctx = contexto;
  if (caja && caja.isConnected && caja.querySelector("#prgCuerpo")) pintar();
}

document.addEventListener("click", e => {
  if (!caja || !caja.contains(e.target)) return;
  const dd=e.target.closest('.prg-multi');
  if(e.target.closest('.prg-multi summary'))caja.querySelectorAll('.prg-multi[open]').forEach(x=>{if(x!==dd)x.open=false;});
  if(!dd)caja.querySelectorAll('.prg-multi[open]').forEach(x=>x.open=false);
  const t=e.target.closest("button");if(!t)return;
  const d = t.dataset;
  if (d.prgVista) { vista = d.prgVista; pintar(); }
  else if (d.prgFiltros !== undefined) { filtrosAbiertos=!filtrosAbiertos;pintar(); }
  else if (d.prgPeriodo) { periodo=d.prgPeriodo;pintar(); }
  else if (d.prgDia) { cursor=fechaDeClave(d.prgDia);destino='';pintar();const detalle=caja.querySelector('.prg-detalle-dia');detalle?.scrollIntoView({block:'nearest'}); }
  else if(d.prgResumen){resumenActivo=d.prgResumen;destino='';if(resumenActivo!=='todas')moverCursorAlFiltro();pintar();caja.querySelector(`[data-prg-resumen="${resumenActivo}"]`)?.focus({preventScroll:true});}
  else if(d.prgLimpiarTodo!==undefined){limpiarFiltros();pintar();}
  else if(d.prgLimpiarCampo){seleccionFiltros[d.prgLimpiarCampo]?.clear();pintar();}
  else if (d.prgLimpiar !== undefined) { q=''; destino=''; caja.querySelector('#prgBuscar').value=''; pintar(); caja.querySelector('#prgBuscar').focus(); }
  else if (d.prgHoy !== undefined) { const h=new Date(); cursor=fechaLocal(h);destino='';pintar(); }
  else if (d.prgProxima !== undefined) {
    const a=proximaActividad(filtradas()); if(!a)return;
    const fecha=inicio(a);cursor=fechaLocal(fecha);destino=fecha.toISOString();pintar();
    const boton=caja.querySelector(`[data-prg-fecha="${destino}"]`)||caja.querySelector(`.prg-detalle-dia [data-actividad-inicio="${destino}"]`); if(boton){boton.scrollIntoView({block:'nearest',behavior:'smooth'});boton.focus({preventScroll:true});}
  }
  else if (d.prgMes) { destino='';const paso=Number(d.prgMes);if(periodo==='mes'){const next=new Date(cursor.getFullYear(),cursor.getMonth()+paso,1);cursor=new Date(next.getFullYear(),next.getMonth(),Math.min(cursor.getDate(),new Date(next.getFullYear(),next.getMonth()+1,0).getDate()));}else cursor=sumaDias(cursor,paso*(periodo==='semana'?7:1)); pintar(); }
});
document.addEventListener("input", e => {
  if(!caja?.contains(e.target))return;
  if(e.target.hasAttribute("data-prg-busca-opcion")){filtrarOpciones(e.target);return;}
  if (e.target.id === "prgBuscar") { q = e.target.value; destino=""; pintar(); }
});

document.addEventListener('change',e=>{
  if(!caja?.contains(e.target))return;
  const el=e.target,k=el.dataset.prgCheck;
  if(k&&seleccionFiltros[k]){if(el.checked)seleccionFiltros[k].add(el.value);else seleccionFiltros[k].delete(el.value);}
  else if(el.id==='prgFecha'){filtroFecha=el.value;moverCursorAlFiltro();}
  else if(el.id==='prgDesde'){desde=el.value;moverCursorAlFiltro();}
  else if(el.id==='prgHasta'){hasta=el.value;moverCursorAlFiltro();}
  else return;
  destino='';pintar();
});
