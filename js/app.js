// SCaD Gestión · App · v0.16.16
// v0.16.16: alineación del alcance y columnas de consulta de proyectos.
// v0.16.15: modal Programar, participación por pestañas y valores iniciales explícitos.
// Consulta parcial de registros por referencia explícita de instancia.
// v0.16.11: filtros múltiples, período, resumen y limpieza global en Programación.
// v0.16.10: presentación de Programación; sin cambios en acciones, permisos ni backend.
// v0.16.9: adjuntos de minuta independientes de los proyectos; conserva adjuntos SEG.
// v0.16.7: indicador de proyectos autorizados y ámbito inicial Autorizado + En proceso.
// v0.16.6: ámbito de proyectos con casillas multiselección y aplicación conjunta.
// v0.16.5: el ámbito de PROYECTOS gobierna los indicadores y consultas de REQ y SEG en el inicio.
// v0.16.4: consultas del resumen inicial en la misma pantalla, menú persistente y retorno al resumen.
// v0.16.3: separadores visuales entre bloques del resumen inicial.
// v0.16.2: inicio por bloques PROYECTOS / REQUERIMIENTOS / SEGUIMIENTOS, alertas de proyectos en proceso.
// v0.16.1: inicio a todo el ancho y tarjetas de indicadores compactas.
// Consulta general REQ/SEG, restricción explícita e hilos de seguimiento; documentos restringidos.
// v0.15.16: reporte por hitos en cada vista; exportación con revalidación del alcance en el servidor.
// v0.11.0: banderita roja de relevancia en el registro de seguimiento (marcable por el ADM y el responsable).
// v0.7.10: el responsable agrega requerimientos extraordinarios (categoría 2 o 3) y los edita; la categoría 1 y los validados no se editan.
// v0.7.9: el catálogo de documentos se denomina Tipo de acreditación (la forma de acreditar el cumplimiento).
// v0.7.8: tarjeta de identidad compacta visible en todas las vistas (avatar, nombre, correo, rol y vista activa).
// v0.7.7: seguimiento en tabla (No., columnas elegibles, búsqueda con limpiar, exportación Excel y PDF).
// v0.7.6: Validar (cumplido) sin documento; marca de espera de documento para el responsable.
// v0.7.5: toggle para minimizar los indicadores de avance en la vista del proyecto; se quita el aviso de Previsión sobre el checklist.
// v0.7.4: detalle del requerimiento con barra azul y sólo la X para cerrar; la casilla de visibilidad indica la categoría de la instancia.
// v0.7.3: el registro de seguimiento lo integra el ADM y el responsable, desde la pestaña Seguimiento o desde el requerimiento (misma acción).
// v0.7.2: vista de proyecto a todo el ancho; tabla sin número de fila y categoría como número; detalle del requerimiento con acciones y su seguimiento (anotar desde el requerimiento).
// v0.7.1: folio sólo con el número de registro (001); categoría tomada del requerimiento cuando el renglón no la trae; barra de búsqueda y filtros con diseño de herramienta; tabla con encabezado y columnas ajustadas.
// v0.7.0: checklist en tabla (No., folio de registro, columnas elegibles), búsqueda y filtros (estado, instancia, categoría, plazo), detalle del requerimiento en diálogo con sus acciones, y exportación a Excel y PDF.
// v0.6.16: curva de avance del expediente (planificado vs. real) en el checklist; tooltip y detalle al clic.
// v0.6.15: sin botón de requerimiento extraordinario (el ADM define los requerimientos); el diálogo de requerimiento sólo ajusta la fecha compromiso, obligatoria.
// v0.6.12: barra de vistas con íconos; modo de vista bajo la EO en la barra superior.
// v0.6.10: foto del avatar como imagen en la barra superior, el menú y el perfil.
// v0.6.8: política de privacidad y condiciones del servicio en modal desde el menú de cuenta.
// v0.6.0: pantalla de bienvenida (js/bienvenida.js): visitante con planes; usuario con resumen del día según el rol.
// v0.5.2: inicio con logotipo centrado, zoom y disolución.
// v0.5.1: identidad visual y barra azul de navegación, estilo NEXUS.
// v0.5.0: Programación sobre el núcleo SYS (gestionCore v0.3.0): tipos de actividad del
//         catálogo SYS autorizados por rol; el ADM programa requeridas (de un proyecto o
//         generales de la EO); permisos por actividad desde el backend; vista Instancia.
// v0.4.0: actividades requeridas (ADM) y propias (colaborador, ligadas a un proyecto); alta, edición y
//         baja de propias; cumplimiento desde la actividad o desde Seguimiento (siempre deja anotación);
//         el ADM convierte una propia en requerida; pestaña Agenda en el proyecto.
// v0.3.0: módulo Programación (modelo NEXUS: actividades del contexto SYS, calendario/lista,
//         filtro por tipo, búsqueda, detalle) y bloque "Actividades de hoy" en los listados.
// v0.2.0: menú de cuenta normalizado (avatar + nombre a mostrar), Editar perfil (sysPwaProfile),
//         Instalar app (tutorial en video para iPhone), vistas Dirección / Operación / Instancia
//         (el ADM las alterna desde el menú), Panel de Control sólo ADM, búsqueda y filtro de proyectos.
// v0.1.1: la ficha muestra todas las instancias otorgantes con su aportación y resultado.
// Vistas por rol de la EO (sin roles nuevos): ADM → las tres · EJECUTIVO → Dirección ·
// staff → Operación · CLIENTE → Instancia. Sólo en Operación se trabaja el checklist;
// Dirección e Instancia son de consulta. El estatus se actualiza en el panel.
import { captureTokenFromHash, hasToken, startLogin, logout } from "./auth.js";
import { contexto, api, sys, subirADrive, ApiError } from "./api.js?v=0.11.0";
import { bienvenidaVisitante, bienvenidaUsuario, detallePlan } from "./bienvenida.js?v=0.16.2";
import { prepararDocumento } from "./documentos.js?v=0.11.0";
import { documentoLegal } from "./legal.js";
import {
  abrirProgramacion, repintarProgramacion, setContexto, actividades, buscarActividad, idDe, listaHtml, deHoy,
  inicio, fin, hora, titulo, tipoDe, lugar, detalle, todoDia, origenDe, cumplida, programada, sinCumplir, colorDe
} from "./programacion.js?v=0.16.15";

import { alcanceFormulario, leerAlcance, alcanceTexto, conectarAlcance } from "./programacionAlcance.js?v=0.16.15";

import { minutaEditorHtml, leerMinuta, conectarMinutaEditor, exportarActividadPdf } from "./actividadMinuta.js?v=0.16.9";

import { asistenciaHtml, conectarAsistencia } from "./actividadAsistencia.js?v=0.15.25";
import { iconoGuardar, iconoEditar, iconoEliminar, iconoPdf, iconoGoogle, marcaCal, vigilarGuardado } from "./accionesUi.js?v=0.15.6";

import { generarReporteProyectos, generarExcelTabla } from "./reporteProyectos.js?v=0.15.15";

import { cadenaHitosReporte, COLORES_HITOS, estatusHitos, consultarHitosPermitidos, prepararReporteHitos, generarReporteHitos, ConsultaHitosCancelada } from "./reporteHitos.js?v=0.15.16";

import { consultarSeguimientos, fechaSeguimiento, filtrarSeguimientos, COLUMNAS_SEGUIMIENTO,
  valorSeguimiento, generarReporteSeguimientos, verificarConsultaSeguimientos } from "./reporteSeguimientos.js?v=0.16.2";

export const VERSION = "GESTION_APP v0.16.16";
const PANEL_URL = "https://www.scad.mx/panel-gestion";

const ESTATUS = {
  PREVISION: "Previsión", AUTORIZADO: "Autorizado", EN_PROCESO: "En proceso",
  DETENIDO: "Detenido", CONCLUIDO: "Concluido", CANCELADO: "Cancelado"
};
const claveEstatus = p => p.estatus === "PAUSADO" ? "DETENIDO" : (Object.hasOwn(ESTATUS, p.estatus) ? p.estatus : "SIN_ASIGNAR");
const etiquetaEstatus = p => ESTATUS[claveEstatus(p)] || "Sin asignar";
const chipEstatus = p => `<span class="chip estatus" data-estatus="${claveEstatus(p)}">${esc(etiquetaEstatus(p))}</span>`;
const ESTADOS = {
  PENDIENTE: { t: "Pendiente", c: "" }, SOLICITADO: { t: "Solicitado", c: "info" }, ENTREGADO: { t: "Entregado · por revisar", c: "warn" },
  OBSERVADO: { t: "Observado", c: "bad" }, VALIDADO: { t: "Validado", c: "ok" }, NO_APLICA: { t: "No aplica", c: "mute" }
};
const ACCION = {
  SOLICITADO: { t: "Marcar solicitado", c: "" }, VALIDADO: { t: "Validar", c: "pri" }, OBSERVADO: { t: "Observar", c: "bad" },
  NO_APLICA: { t: "No aplica", c: "" }, PENDIENTE: { t: "Reactivar", c: "" }
};
const RESULTADO = { PENDIENTE: { t: "Pendiente", c: "" }, ENTREGADO: { t: "Expediente entregado", c: "info" }, OTORGADO: { t: "Otorgado", c: "ok" }, NO_OTORGADO: { t: "No otorgado", c: "bad" } };
const MEDIOS = { OFICIO: "Oficio", CORREO: "Correo electrónico", EN_MANO: "Entrega en mano", OTRO: "Otro medio" };

const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fecha = v => { if (!v) return "—"; const d = new Date(v); return isNaN(d) ? "—" : d.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" }); };
const fechaHora = v => { if (!v) return ""; const d = new Date(v); return isNaN(d) ? "" : d.toLocaleString("es-MX", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }); };
const isoDia = v => { if (!v) return ""; const d = new Date(v); if (isNaN(d)) return ""; return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const pesos = v => (v === null || v === undefined) ? "—" : "$" + Number(v).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tamano = b => b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";

const S = { indMin: false, segQ: "", segBandera: "", segInst:"", segCols: ["bandera", "fecha", "autor", "ref", "instancias", "estado", "hilo", "nota"], ctx: null, modo: null, proyectos: [], estatus: "TODOS", resumen: "proyectos", q: "", tipo: "", det: null, tab: "checklist", filtroReq: "TODOS", reqQ: "", reqF: { estado: "", inst: "", cat: "", venc: "", bandera: "" }, reqCols: ["folio", "bandera", "etiqueta", "instancia", "categoria", "compromiso", "estado", "semaforo"], reqSel: null };

let consultaInicio = null;
const AMBITO_INICIO_PREDETERMINADO = "AUTORIZADO|EN_PROCESO";
let ambitoInicio = AMBITO_INICIO_PREDETERMINADO, contextoAmbitoInicio = "", revisionResumenInicio = 0;

const ins = id => (S.ctx?.instancias || []).find(i => i.id === id) || null;
const insEtq = id => { const i = ins(id); return i ? (i.siglas || i.nombre) : ""; };
const tipoDoc = k => (S.ctx?.catalogos?.tiposDocumento || []).find(x => x.clave === k)?.etiqueta || "";
const tipoPry = k => (S.ctx?.catalogos?.tiposProyecto || []).find(x => x.clave === k)?.etiqueta || "";
const norm = v => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ── Vistas (modo) ────────────────────────────────────────────
const ICONOS_VISTA = {'DIRECCION': '<svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 20V12h4v8m2 0V8h4v12m2 0V4h4v16M3 20h18"/></svg>', 'OPERACION': '<svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 10l1 1 2-2m2 1h3M8 16l1 1 2-2m2 1h3"/></svg>', 'INSTANCIA': '<svg class="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m3 8 9-5 9 5H3Zm2 2v9m5-9v9m4-9v9m5-9v9M3 21h18M3 19h18"/></svg>'};
const MODOS = {
  DIRECCION: { t: "Dirección", band: "MODO DIRECCIÓN", lista: "Proyectos", sub: "Cartera de proyectos de la EO." },
  OPERACION: { t: "Operación", band: "MODO OPERACIÓN", lista: "Mis proyectos" },
  INSTANCIA: { t: "Instancia", band: "MODO INSTANCIA", lista: "Proyectos" }
};
const usr = () => S.ctx?.usuario || {};
const rolApp = () => String(usr().modo || "").toUpperCase();
const esAdm = () => rolApp() === "ADM" || usr().admPrincipal === true;
function modosDisponibles() {
  if (esAdm()) return ["DIRECCION", "OPERACION", "INSTANCIA"];
  return { EJECUTIVO: ["DIRECCION"], OPERACION: ["OPERACION"], CLIENTE: ["INSTANCIA"] }[rolApp()] || [];
}
const claveModo = () => `gestion.modo.${usr().memberId || S.ctx?.memberId || usr().email || "u"}`;
function resolverModo() {
  const ms = modosDisponibles();
  let guardado = "";
  try { guardado = localStorage.getItem(claveModo()) || ""; } catch (_) { /* sin almacenamiento */ }
  return ms.includes(guardado) ? guardado : (ms[0] || null);
}
// Aviso temporal de contexto: no bloquea interacción ni espera a las consultas.
let avisoModoTimer = null;
function ocultarAvisoModo() {
  clearTimeout(avisoModoTimer);
  avisoModoTimer = null;
  const el = $("#avisoModoVista");
  if (el) { el.hidden = true; el.textContent = ""; }
}
function mostrarAvisoModo(modo) {
  ocultarAvisoModo();
  if (!MODOS[modo]) return;
  let el = $("#avisoModoVista");
  if (!el) {
    el = document.createElement("div");
    el.id = "avisoModoVista";
    el.className = "aviso-modo-vista";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-atomic", "true");
    document.body.appendChild(el);
  }
  el.dataset.tone = modo;
  el.innerHTML = `<div class="aviso-modo-tarjeta">${ICONOS_VISTA[modo]}<span>Modo de vista</span><strong>${MODOS[modo].t.toUpperCase()}</strong><div class="aviso-modo-tiempo" aria-hidden="true"><i></i></div></div>`;
  el.hidden = false;
  avisoModoTimer = setTimeout(ocultarAvisoModo, 2000);
}
function pintarModo() {
  const modoAnterior = document.body.dataset.modo;
  const b = $("#modeBand");
  b.hidden = true; // la vista se indica en la barra superior, bajo la EO
  const t = $("#modoTxt");
  t.hidden = !S.modo;
  if (S.modo) { t.textContent = MODOS[S.modo].band; document.body.dataset.modo = S.modo; }
  else { delete document.body.dataset.modo; ocultarAvisoModo(); }
  if (S.modo && modoAnterior !== S.modo) mostrarAvisoModo(S.modo);
  const ms = modosDisponibles(), box = $("#menuModos");
  box.hidden = ms.length < 2;
  box.innerHTML = ms.length < 2 ? "" : `<span class="menu-sec">VISTA</span>` + ms.map(m =>
    `<button type="button" class="menu-modo ${m === S.modo ? "on" : ""}" data-modo="${m}" data-tone="${m}" aria-pressed="${m === S.modo}">${ICONOS_VISTA[m]}<span>${MODOS[m].t}</span>${m === S.modo ? "<b>✓</b>" : ""}</button>`).join("");
}
async function cambiarModo(m) {
  cerrarMenu();
  if (m === S.modo) return;
  restablecerAmbitoInicio();
  S.modo = m;
  try { localStorage.setItem(claveModo(), m); } catch (_) { /* sin almacenamiento */ }
  Object.assign(S, { estatus: "TODOS", resumen: "proyectos", q: "", tipo: "", det: null });
  TABLAS.pro.ids.clear();
  TABLAS.pro.vista = "";
  pintarModo();
  history.replaceState({}, "", "#/inicio");
  marcarSeccion("");
  $("#view").innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
  await cargarLista();
  pintarBienvenida();
}

// ── Identidad y menú de cuenta ───────────────────────────────
const nombreMostrar = () => usr().nombreVisible || usr().nombreApp || usr().nombre || "Usuario";
const iniciales = n => String(n || "U").trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join("").toUpperCase() || "U";
function urlImagen(v) {
  if (!v) return "";
  if (typeof v === "object") return urlImagen(v.url || v.src);
  const t = String(v).trim();
  if (t.startsWith("wix:image://v1/")) { const id = t.slice(15).split("/")[0]; return id ? `https://static.wixstatic.com/media/${id}` : ""; }
  return t;
}
// La foto va como <img> (no como fondo CSS), para que no dependa de reglas de fondo del tema.
function pintarAvatar(el, url, nombre) {
  el.style.backgroundImage = "";
  if (url) { el.textContent = ""; el.innerHTML = `<img src="${esc(url)}" alt="" referrerpolicy="no-referrer">`; }
  else { el.innerHTML = ""; el.textContent = iniciales(nombre); }
}
// Tarjeta de identidad compacta: se ve en cualquier vista (avatar, nombre, correo, rol y vista activa).
function pintarIdentidad() {
  const n = nombreMostrar(), foto = urlImagen(usr().avatar || usr().foto);
  $("#eoName").textContent = S.ctx.eo?.nombreMostrar || S.ctx.eo?.nombre || "";
  $("#topName").textContent = n;
  $("#menuName").textContent = n;
  $("#menuEmail").textContent = usr().email || S.ctx.email || "";
  pintarAvatar($("#topAvatar"), foto, n);
  pintarAvatar($("#menuAvatar"), foto, n);
  $("#btnPanel").hidden = !esAdm();
}
let menuOrigen = null;
function cerrarMenu(devolverFoco = false) {
  $("#accountMenu").hidden = true;
  [$("#account"), $("#navOptions")].forEach(b => b.setAttribute("aria-expanded", "false"));
  if (devolverFoco) menuOrigen?.focus();
}
function alternarMenu(origen) {
  const menu = $("#accountMenu"), abrir = menu.hidden || menuOrigen !== origen;
  cerrarMenu();
  if (!abrir) return;
  menuOrigen = origen;
  menu.classList.toggle("from-nav", origen.id === "navOptions");
  menu.hidden = false;
  [$("#account"), $("#navOptions")].forEach(b => b.setAttribute("aria-expanded", "true"));
  $("#closeOptions").focus();
}
function marcarSeccion(seccion) {
  document.querySelectorAll("[data-sec]").forEach(a => {
    const activa = a.dataset.sec === seccion;
    a.classList.toggle("on", activa);
    if (activa) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
}
function abrirPanel() {
  const u = new URL(PANEL_URL);
  const eo = S.ctx?.eo?.codigoEO || S.ctx?.eo?.codigo;
  if (eo) u.searchParams.set("scadEO", eo);
  window.location.assign(u.toString());
}
async function actualizar() {
  const consultaAnterior = location.hash === "#/seguimientos" ? REP_SEG : null;
  cerrarMenu();
  const c = await tarea(() => contexto());
  if (!c) return;
  S.ctx = c;
  setContexto(c);
  pintarIdentidad();
  if (!modosDisponibles().includes(S.modo)) S.modo = resolverModo();
  pintarModo();
  await cargarLista();
  if (consultaAnterior?.clave === claveConsultaSeg() && consultaAnterior.filtros) REP_SEG = { ...consultaAnterior, registros: [], aplicados: null, pagina: 0, seleccion: [], aviso: "" };
  ruta();
  if (consultaAnterior?.aplicados && consultaAnterior.clave === claveConsultaSeg() && location.hash === "#/seguimientos") $("#reporteSeguimientos form")?.requestSubmit();
  aviso("Información actualizada.");
}

// ── Instalar app ─────────────────────────────────────────────
let promptInstalar = null;
const instalada = () => window.matchMedia?.("(display-mode: standalone)")?.matches === true || navigator.standalone === true;
const esIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function pintarInstalar() { $("#installButton").hidden = instalada(); }
async function instalar() {
  if (instalada()) return;
  if (esIOS()) {
    dialogo(`<h3>Instalar app en iPhone</h3>
      <video class="tuto" controls playsinline webkit-playsinline preload="metadata" disablepictureinpicture>
        <source src="./assets/tutorial-instalar-app.mp4" type="video/mp4">Tu navegador no puede reproducir este tutorial.</video>
      <p class="muted sm">En Safari: Compartir → Agregar a pantalla de inicio.</p>`, null, { textoCerrar: "Cerrar" });
    return;
  }
  promptInstalar = promptInstalar || window.__gestionInstallPrompt;
  if (!promptInstalar) { aviso("Abre el menú del navegador y elige «Instalar app» o «Agregar a la pantalla de inicio»."); return; }
  promptInstalar.prompt();
  await promptInstalar.userChoice.catch(() => null);
  promptInstalar = window.__gestionInstallPrompt = null;
  pintarInstalar();
}
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); promptInstalar = window.__gestionInstallPrompt = e; pintarInstalar(); });
window.addEventListener("appinstalled", () => { promptInstalar = window.__gestionInstallPrompt = null; pintarInstalar(); });

// Enlace de instalación (?install=1, p. ej. botón INSTALAR del SCaD HUB).
// El navegador sólo permite abrir la instalación tras un toque del usuario: se ofrece en un diálogo.
function instalarDesdeEnlace() {
  const url = new URL(location.href);
  if (url.searchParams.get("install") !== "1") return;
  url.searchParams.delete("install");
  history.replaceState(history.state, "", url.pathname + url.search + url.hash);
  if (instalada()) return;
  if (esIOS()) { instalar(); return; }
  dialogo(`<h3>Instalar SCaD Gestión</h3><p class="muted sm">Agrega la app a este dispositivo para abrirla directamente.</p>`,
    () => { cerrarDialogo(); instalar(); }, { textoBoton: "Instalar", clase: "pri", textoCerrar: "Ahora no" });
}
window.addEventListener("load", () => setTimeout(instalarDesdeEnlace, 1200));

// ── Editar perfil (sysPwaProfile, igual que en las demás apps SYS) ──
const leerFoto = f => new Promise((ok, mal) => { const r = new FileReader(); r.onload = () => ok(String(r.result || "")); r.onerror = () => mal(new Error("No fue posible leer la fotografía.")); r.readAsDataURL(f); });
function dlgPerfil() {
  cerrarMenu();
  const u = usr(), n = nombreMostrar();
  dialogo(`<div class="perfil-head"><span id="pAvatar" class="avatar xl"></span><div><span class="kicker">PERFIL</span><h3>Editar perfil</h3></div></div>
    <label class="f">Nombre a mostrar<input id="pNombre" maxlength="80" autocomplete="name" value="${esc(n === "Usuario" ? "" : n)}"></label>
    <label class="f">Teléfono / WhatsApp<input id="pTel" type="tel" maxlength="30" autocomplete="tel" value="${esc(u.telefono || "")}"></label>
    <div class="f">Avatar<input id="pFoto" type="file" accept="image/*" hidden>
      <div class="row"><button type="button" class="btn sm" data-foto="elegir">Cargar foto</button><button type="button" class="btn sm" data-foto="camara">Tomar foto</button></div></div>
    <div class="fijo"><span>Correo</span><b>${esc(u.email || S.ctx.email || "—")}</b></div>`,
  async () => {
    const memberId = u.memberId || S.ctx.memberId;
    if (!memberId) { aviso("No fue posible identificar tu cuenta. Usa Actualizar e intenta de nuevo.", "bad"); return; }
    const f = $("#pFoto").files?.[0];
    if (f && f.size > 5 * 1048576) { aviso("La fotografía debe pesar máximo 5 MB.", "bad"); return; }
    const datos = { memberId, app: "GESTION", nombreApp: $("#pNombre").value.trim(), telefono: $("#pTel").value.trim() };
    const r = await tarea(async () => {
      if (f) datos.foto = { base64: await leerFoto(f), mimeType: f.type, fileName: f.name };
      return sys("sysPwaProfile", datos);
    }, { mensajeOk: "Perfil actualizado." });
    if (!r) return;
    u.nombreVisible = String(r.nombreApp || datos.nombreApp || u.nombreVisible || "").trim();
    u.telefono = String(r.telefono ?? datos.telefono);
    if (r.avatar) u.avatar = r.avatar;
    pintarIdentidad();
    cerrarDialogo();
  });
  pintarAvatar($("#pAvatar"), urlImagen(u.avatar || u.foto), n);
}

// ── Avisos y ocupado ─────────────────────────────────────────
let avisoT = null;
function aviso(texto, tipo = "ok") {
  const el = $("#toast");
  el.textContent = texto;
  el.className = `toast ${tipo}`;
  el.hidden = false;
  clearTimeout(avisoT);
  avisoT = setTimeout(() => { el.hidden = true; }, tipo === "bad" ? 6000 : 3200);
}
let tareasPendientes = 0;
function ocupado(on, mensaje = "Procesando solicitud…") {
  tareasPendientes = Math.max(0, tareasPendientes + (on ? 1 : -1));
  const capa = $("#busy");
  capa.hidden = tareasPendientes === 0;
  if (on) $("#busyText").textContent = mensaje;
  document.body.setAttribute("aria-busy", String(tareasPendientes > 0));
}
async function tarea(fn, { mensajeOk = "", mensajeCarga = "Procesando solicitud…" } = {}) {
  ocupado(true, mensajeCarga);
  try {
    const r = await fn();
    if (mensajeOk || r?.mensaje) aviso(mensajeOk || r.mensaje);
    return r;
  } catch (e) {
    if (e instanceof ApiError && e.code === "AUTH_REQUIRED") { pantalla("login"); return null; }
    aviso(e?.message || "Ocurrió un error.", "bad");
    return null;
  } finally { ocupado(false); }
}

// ── Pantallas de acceso ──────────────────────────────────────
function pantalla(tipo, mensaje = "") {
  restablecerAmbitoInicio();
  document.querySelector("main")?.classList.remove("inicio");
  ocultarAvisoModo();
  delete document.body.dataset.modo;
  REP_SEG = null;
  $("#view").innerHTML = "";
  const g = $("#gate");
  g.hidden = false;
  $("#account").hidden = true;
  $("#modeBand").hidden = true;
  $("#secciones").hidden = true;
  document.body.classList.remove("has-nav");
  cerrarMenu();
  const t = {
    cargando: `<div class="spinner"></div><p>Cargando…</p>`,
    login: `<img class="gate-logo" src="./assets/branding/scad-gestion-completo.png" alt="SCaD GESTIÓN · Organización, Control, Resultados">${bienvenidaVisitante()}`,
    error: `<h1>No fue posible entrar</h1><p>${esc(mensaje)}</p><button class="btn pri" id="btnRetry">Reintentar</button> <button class="btn" id="btnLogin">Iniciar sesión</button>`,
    sinAcceso: bienvenidaVisitante({ sesion: true, nombre: nombreMostrar() })
  }[tipo];
  g.innerHTML = `<div class="gate-card ${tipo === "login" || tipo === "sinAcceso" ? "wide" : ""}">${t}</div>`;
  $("#btnLoginTop").hidden = tipo !== "login";
}

// ── Arranque ─────────────────────────────────────────────────
async function iniciar() {
  $("#ver").textContent = VERSION;
  const splashVer = $("#splashVer");
  if (splashVer) splashVer.textContent = VERSION;
  console.info(VERSION);
  pintarInstalar();
  captureTokenFromHash();
  if (!hasToken()) { pantalla("login"); return; }
  pantalla("cargando");
  try {
    S.ctx = await contexto();
    setContexto(S.ctx);
  } catch (e) {
    if (e.code === "AUTH_REQUIRED") { if (!startLogin()) pantalla("login"); return; }
    pantalla("error", e.message);
    return;
  }
  pintarIdentidad();
  S.modo = resolverModo();
  if (!S.modo) { pantalla("sinAcceso"); return; }
  $("#gate").hidden = true;
  $("#account").hidden = false;
  $("#btnLoginTop").hidden = true;
  $("#secciones").hidden = false;
  document.body.classList.add("has-nav");
  pintarModo();
  if (!location.hash || location.hash === "#/") history.replaceState({}, "", "#/inicio");
  await cargarLista();
  ruta();
}

async function cargarLista() {
  const clave = claveReporteHitos(), vista = S.modo;
  const r = await tarea(() => api("PROYECTOS", { vista }));
  if (clave !== claveReporteHitos()) return;
  S.proyectos = r ? (r.proyectos || []) : [];
  reiniciarReporteHitos();
  REP_SEG = null;
}

function ruta() {
  document.querySelector("main")?.classList.remove("inicio");
  const h = location.hash || "";
  document.querySelector("main")?.classList.remove("inicio-con-consulta");
  if (h !== "#/inicio" && !/^#\/p\//.test(h)) restablecerConsultaInicio();
  const reporte = h === "#/seguimientos";
  document.querySelector("main")?.classList.toggle("ancho", reporte || /^#\/p\//.test(h));
  const prg = /^#\/programacion(?:\/([^/]+))?/.exec(h);
  cerrarMenu();
  marcarSeccion(reporte ? "seguimientos" : prg ? "programacion" : "proyectos");
  if (reporte) {
    S.det = null;
    pintarReporteSeguimientos();
    return;
  }
  if (prg) {
    S.det = null;
    abrirProgramacion($("#view"), S.ctx, { puedeProgramar: puedeProgramar() });
    montarGoogleCalendar(h);
    if (prg[1]) dlgActividad(decodeURIComponent(prg[1]));
    return;
  }
  if (h === "#/inicio") { S.det = null; marcarSeccion(""); pintarBienvenida(); return; }
  const m = /^#\/p\/([\w-]+)/.exec(h);
  if (m) abrirProyecto(m[1]).then(() => {
    const req = new URLSearchParams(h.split("?")[1] || "").get("req");
    if (req && S.det?.checklist?.some(x => x.id === req)) dlgDetalleReq(req);
    const params=new URLSearchParams(h.split("?")[1]||"");
    const seg=params.get("seg");
    if(seg && location.hash===h && S.det?.proyecto?.id===m[1]){S.tab="seguimiento";pintarProyecto();dlgDetalleSeg(seg,params.get("hilo")==="1");}
  });
  else { S.det = null; pintarLista(); }
}
function montarGoogleCalendar(hash) {
  const cabecera = $("#view .hero .row");
  if (!cabecera) return;

  const parametros = new URLSearchParams(hash.slice("#/programacion?".length));
  const retorno = hash.startsWith("#/programacion?") ? parametros.get("gcal") : null;
  const codigo = parametros.get("gcalCode") || "";
  if (retorno !== null) {
    parametros.delete("gcal");
    parametros.delete("gcalCode");
    const consulta = parametros.toString();
    history.replaceState(history.state, "", "#/programacion" + (consulta ? "?" + consulta : ""));
  }

  const menu = document.createElement("details");
  menu.className = "gcal-menu";
  menu.innerHTML = `
    <summary class="gcal-activar" title="Google Calendar" aria-label="Opciones de Google Calendar">
      ${marcaCal}
      <span class="gcal-flecha" aria-hidden="true"></span>
    </summary>
    <div class="gcal-opciones" role="group" aria-label="Google Calendar">
      <button type="button" data-gcal-sync hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4v5h-5M4 20v-5h5M5 9a7.5 7.5 0 0 1 12.4-3L20 9M4 15l2.6 3A7.5 7.5 0 0 0 19 15"/></svg>
        <span>Sincronizar</span>
      </button>
      <button type="button" data-gcal-conexion>
        ${marcaCal}
        <span></span>
      </button>
    </div>`;
  const activador = menu.querySelector("summary");
  const sincronizar = menu.querySelector("[data-gcal-sync]");
  const boton = menu.querySelector("[data-gcal-conexion]");
  const etiquetaConexion = boton.querySelector("span:last-child");
  const cerrarOpciones = () => { menu.open = false; activador.focus(); };
  menu.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.open) {
      e.preventDefault();
      cerrarOpciones();
    }
  });
  cabecera.classList.add("wrap", "gcal-cabecera");
  cabecera.append(menu);

  let conectado = null;
  function mostrarEstado(estado) {
    conectado = estado;
    sincronizar.hidden = estado !== true;
    etiquetaConexion.textContent = estado === null
      ? "Revisar conexión"
      : estado ? "Desconectar" : "Conectar";
  }

  async function consultarEstado() {
    boton.disabled = true;
    etiquetaConexion.textContent = "Consultando conexión…";
    try {
      const resultado = await api("GCAL_ESTADO");
      mostrarEstado(resultado.conectado === true);
      return conectado;
    } catch (error) {
      mostrarEstado(null);
      if (boton.isConnected) aviso(error.message || "No se pudo consultar la conexión con Google Calendar.", "bad");
      return null;
    } finally {
      boton.disabled = false;
    }
  }

  async function desconectar() {
    if (boton.disabled) return;
    boton.disabled = true;
    try {
      const resultado = await tarea(() => api("GCAL_DESCONECTAR"));
      if (!resultado) return;
      mostrarEstado(resultado.conectado === true);
      cerrarDialogo();
      if (!conectado) aviso("Google Calendar desconectado.");
    } finally {
      boton.disabled = false;
    }
  }

  sincronizar.addEventListener("click", async () => {
    if (!conectado || sincronizar.disabled || boton.disabled) return;
    cerrarOpciones();
    sincronizar.disabled = true;
    boton.disabled = true;
    try {
      const resultado = await tarea(async () => {
        let pendientes = Infinity;
        while (sincronizar.isConnected) {
          const lote = await api("GCAL_SINCRONIZAR");
          if (!Number.isSafeInteger(lote.pendientes) || lote.pendientes < 0) {
            throw new Error("No se pudo confirmar el avance en Google Calendar. Puedes reintentar.");
          }
          if (lote.pendientes === 0) return lote;
          if (lote.pendientes >= pendientes) {
            throw new Error("Quedan actividades por sincronizar. Pulsa Sincronizar para continuar.");
          }
          pendientes = lote.pendientes;
          $("#busyText").textContent = `Sincronizando con Google Calendar… Quedan ${pendientes}.`;
        }
      }, { mensajeCarga: "Sincronizando los próximos 30 días con Google Calendar…" });

      if (resultado && sincronizar.isConnected) {
        aviso(resultado.total === 0
          ? "No hay actividades con horario para sincronizar en los próximos 30 días."
          : "Google Calendar está al día para los próximos 30 días.");
      }
    } finally {
      sincronizar.disabled = false;
      boton.disabled = false;
    }
  });

  boton.addEventListener("click", async () => {
    if (conectado === null) {
      await consultarEstado();
      return;
    }
    cerrarOpciones();
    if (conectado) {
      dialogo(
        "<h3>Desconectar Google Calendar</h3><p>Se desconectará para este contexto. El calendario y sus eventos se conservarán en Google.</p>",
        desconectar, { textoBoton: "Desconectar", clase: "bad" }
      );
      return;
    }

    boton.disabled = true;
    try {
      const resultado = await api("GCAL_CONECTAR");
      if (resultado.conectado === true) {
        mostrarEstado(true);
        aviso("Google Calendar ya está conectado.");
        return;
      }
      const url = new URL(resultado.url);
      if (url.origin !== "https://accounts.google.com" || url.pathname !== "/o/oauth2/v2/auth") {
        throw new Error("La dirección de autorización de Google no es válida.");
      }
      location.assign(url.href);
    } catch (error) {
      aviso(error.message || "No se pudo abrir Google Calendar.", "bad");
    } finally {
      boton.disabled = false;
    }
  });

  consultarEstado().then(estado => {
    if (!boton.isConnected) return;
    if (retorno === "conectado" && estado === true) {
      aviso("Google Calendar conectado.");
    } else if (retorno === "conectado" && estado === false) {
      aviso("La conexión con Google Calendar no se pudo confirmar. Puedes reintentar.", "bad");
    } else if (retorno === "cancelado") {
      aviso("Autorización de Google Calendar cancelada.");
    } else if (retorno === "error") {
      const detalle = /^(GCAL_[A-Z_]{1,50}|WDE\d{4})$/.test(codigo) ? " (" + codigo + ")" : "";
      aviso("No se pudo conectar Google Calendar" + detalle + ". Puedes reintentar.", "bad");
    }
  });
}
document.addEventListener("click", e => {
  const menu = document.querySelector(".gcal-menu[open]");
  if (menu && !menu.contains(e.target)) menu.open = false;
});
window.addEventListener("hashchange", () => { if (S.ctx) ruta(); });

// ── Bienvenida (usuario) ─────────────────────────────────────
function pintarBienvenida() {
  const contexto = claveConsultaSeg();
  if (contextoAmbitoInicio !== contexto) {
    restablecerAmbitoInicio();
    contextoAmbitoInicio = contexto;
  }
  document.querySelector("main")?.classList.add("inicio");
  const u = usr(), n = nombreMostrar();
  const rol = { DIRECCION: "Dirección", OPERACION: "Operación", INSTANCIA: "Instancia" }[S.modo] || "";
  const foto = urlImagen(u.avatar || u.foto);
  $("#view").innerHTML = bienvenidaUsuario({
    ctx: S.ctx, modo: S.modo, proyectos: S.proyectos, esAdm: esAdm(), resumenProyectos: resumenProyectos(true),
    identidad: { nombre: n === "Usuario" ? "" : n, email: u.email || S.ctx.email || "", foto, iniciales: iniciales(n) },
    eoNombre: S.ctx.eo?.nombreMostrar || S.ctx.eo?.nombre || "",
    rolEtiqueta: esAdm() ? "Administrador" + (rol ? " · " + rol : "") : rol
  }) + `<section id="inicioConsulta" class="inicio-consulta" aria-label="Consulta del resumen" hidden></section>`;
  const fechaInicio = $(".bien-resumen .bien-fecha");
  if (fechaInicio) $(".inicio-ambito-fila").append(fechaInicio);
  conectarFiltroAmbitoInicio($("[data-filtro-ambito]"));
  cargarResumenInicioSeg();
  pintarConsultaInicio();
}

// ── Lista de proyectos (según la vista) ──────────────────────
const esReferenciado = p => p?.alcanceConsulta === "REFERENCIADO";
const etiquetaAlcance = p => esReferenciado(p)?"Referenciado":"Vinculado";
let filtroAlcanceProyecto = "";
const enEstatus = p => estatusEnAmbito(S.estatus, claveEstatus(p));
const enResumen = p => S.resumen === "proyectos" || p.checklist?.[S.resumen] > 0;
const responsable = p => p.responsableNombre || p.responsable?.nombre || "";
const otorgantesDe = p => (p.otorgantes?.length ? p.otorgantes.map(o => o.instanciaId) : [p.instanciaOtorganteId]).filter(Boolean);
function coincide(p) {
  if (S.tipo && p.tipoProyectoClave !== S.tipo) return false;
  const q = norm(S.q).trim();
  if (!q) return true;
  const txt = norm([p.folio, p.nombre, tipoPry(p.tipoProyectoClave), etiquetaEstatus(p), responsable(p),
    ...otorgantesDe(p).flatMap(id => [insEtq(id), ins(id)?.nombre])].join(" "));
  return q.split(/\s+/).every(w => txt.includes(w));
}

// El ámbito se limita siempre a la cartera autorizada de la vista actual.
const ESTATUS_AMBITO = [...Object.keys(ESTATUS), "SIN_ASIGNAR"];
const estatusEnAmbito = (ambito, estatus) => ambito === "TODOS" || ambito.split("|").includes(estatus);
const normalizarAmbito = seleccion => {
  const claves = ESTATUS_AMBITO.filter(id => seleccion.includes(id));
  return claves.length === ESTATUS_AMBITO.length ? "TODOS" : claves.join("|");
};
// El backend acepta un solo estatus; en ámbitos múltiples se envían sólo los IDs autorizados del ámbito.
const estatusServidorAmbito = ambito => ESTATUS_AMBITO.includes(ambito) ? ambito : "";
const proyectosAmbitoInicio = (ambito = ambitoInicio) => S.proyectos.filter(p => estatusEnAmbito(ambito, claveEstatus(p)));
const etiquetaAmbitoInicio = ambito => ambito === "TODOS" ? "Todos" : (ESTATUS_AMBITO.filter(id => estatusEnAmbito(ambito,id)).map(id => ESTATUS[id] || "Sin asignar").join(", ") || "Sin selección");
const textoAmbitoInicio = (ambito = ambitoInicio) => {
  const n = proyectosAmbitoInicio(ambito).length;
  return `${n} proyecto${n === 1 ? "" : "s"} · ${etiquetaAmbitoInicio(ambito)}`;
};
const sumaReqInicio = (proyectos, clave) => proyectos.reduce((n, p) => n + Number(p.checklist?.[clave] || 0), 0);
function actualizarAmbitoInicio() {
  const etiqueta = $("[data-inicio-ambito]");
  if (etiqueta) etiqueta.textContent = textoAmbitoInicio();
  const proyectos = proyectosAmbitoInicio();
  for (const b of document.querySelectorAll(".inicio-resumen-menu [data-inicio-req]")) {
    const total = sumaReqInicio(proyectos, b.dataset.inicioReq);
    b.querySelector("b").textContent = total;
    b.setAttribute("aria-label", `${b.querySelector("span").textContent}: ${total} · ${textoAmbitoInicio()}`);
  }
}
function resumenProyectos(desdeInicio = false) {
  const P = S.proyectos;
  const suma = k => sumaReqInicio(desdeInicio ? proyectosAmbitoInicio() : P, k);
  const indicadores = [
    ["proyectos", "Proyectos", P.length, ""],
    ...(desdeInicio ? [["autorizados", "Proyectos autorizados", P.filter(p => claveEstatus(p) === "AUTORIZADO").length, ""]] : []),
    ["enProceso", "Proyectos en proceso", P.filter(p => claveEstatus(p) === "EN_PROCESO").length, ""],
    ["entregados", "Requerimientos por revisar", suma("entregados"), "warn"],
    ["vencidos", "Requerimientos vencidos", suma("vencidos"), "bad"],
    ["porVencer", `Requerimientos que vencen en ${S.ctx.reglas?.diasRiesgo || 3} días`, suma("porVencer"), "amber"]
  ];
  const filtro = desdeInicio ? `<details class="kpi-filtro" data-filtro-ambito>
    <summary aria-label="Filtrar proyectos por estatus" title="Filtrar proyectos por estatus"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></svg></summary>
    <div class="kpi-estatus" role="group" aria-label="Estatus de proyectos">
      <label class="kpi-opcion-ambito kpi-opcion-todos"><input type="checkbox" data-ambito-todos><span>Todos</span></label>
      <div class="kpi-opciones-ambito">${ESTATUS_AMBITO.map(valor => `<label class="kpi-opcion-ambito" data-estatus="${esc(valor)}"><input type="checkbox" data-ambito-opcion value="${esc(valor)}" ${estatusEnAmbito(ambitoInicio, valor) ? "checked" : ""}><i aria-hidden="true"></i><span>${esc(ESTATUS[valor] || "Sin asignar")}</span></label>`).join("")}</div>
      <button type="button" class="btn pri kpi-aplicar-ambito" data-ambito-aplicar aria-controls="inicioConsulta">Aplicar</button>
    </div>
  </details>` : "";
  if (desdeInicio) return resumenInicioHTML(indicadores, filtro);
  return `<div class="kpis${desdeInicio ? " con-filtro" : ""}" role="group" aria-label="Resumen de proyectos y requerimientos">
    ${indicadores.map(([clave, etiqueta, total, clase]) => `<button type="button" class="kpi ${clase}" ${clave === "enProceso" ? 'data-proestatus="EN_PROCESO"' : `data-resumen="${clave}"`}
      ${desdeInicio ? "" : `aria-pressed="${clave === "enProceso" ? S.estatus === "EN_PROCESO" && S.resumen === "proyectos" : S.resumen === clave && (clave !== "proyectos" || S.estatus === "TODOS")}" aria-controls="cards"`}><b>${total}</b><span>${etiqueta}</span></button>`).join("")}
    ${filtro}
  </div>`;

}

// Los totales de SEG se obtienen con el mismo alcance autorizado que el reporte general.
const PRIORIDADES_SEG = [
  ["atencion", "Requieren atención", "warn"],
  ["criticos", "Críticos", "bad"],
  ["porVencer", "Próximo a vencer", "amber"]
];
const diasRiesgoSeg = () => {
  const n = Number(S.ctx?.reglas?.diasRiesgo);
  return Number.isSafeInteger(n) && n > 0 && n <= 365 ? n : 3;
};
function prioridadesSeguimiento(s, hoy = fechaSeguimiento(new Date().toISOString()).dia, dias = diasRiesgoSeg()) {
  if (s.fechaCumplimiento || s.tipo === "ACTIVIDAD_CUMPLIDA") return [];
  const claves = [];
  const bandera = banderaSeg(s);
  if (bandera === "ATENCION") claves.push("atencion");
  if (bandera === "DIFICULTAD") claves.push("criticos");
  const plazo = s.fechaCompromisoSeguimiento;
  if (s.requiereCumplimiento === true && /^\d{4}-\d{2}-\d{2}$/.test(plazo || "")) {
    const fin = new Date(Date.parse(hoy + "T00:00:00Z") + dias * 86400000).toISOString().slice(0, 10);
    if (plazo >= hoy && plazo <= fin) claves.push("porVencer");
  }
  return claves;
}
function resumenInicioHTML(indicadores, filtro) {
  const dias = S.ctx.reglas?.diasRiesgo || 3;
  const etiquetas = { proyectos: "Total", autorizados: "Autorizados", enProceso: "En proceso", entregados: "Por revisar", vencidos: "Vencidos", porVencer: `Vencen en ${dias} días` };
  const kpi = ([clave, etiqueta, total, clase]) => {
    const estatus = { autorizados: "AUTORIZADO", enProceso: "EN_PROCESO" }[clave];
    const esReq = ["entregados", "vencidos", "porVencer"].includes(clave);
    return `<button type="button" class="kpi ${clase}" ${estatus ? `data-proestatus="${estatus}"` : `data-resumen="${clave}"`} ${esReq ? `data-inicio-req="${clave}"` : ""} aria-label="${esc(etiqueta)}: ${total}" aria-pressed="false" aria-controls="inicioConsulta"><b>${total}</b><span>${etiquetas[clave]}</span></button>`;
  };
  const seg = PRIORIDADES_SEG.map(([clave, etiqueta, clase]) => `<button type="button" class="kpi ${clase}" data-seg-prioridad-inicio="${clave}" aria-pressed="false" aria-controls="inicioConsulta" disabled title="${clave === "atencion" ? "Bandera Atención sin cumplimiento confirmado" : clave === "criticos" ? "Bandera Dificultad sin cumplimiento confirmado" : `Acciones pendientes con compromiso desde hoy hasta ${diasRiesgoSeg()} días`}"><b data-inicio-seg-total="${clave}">…</b><span>${etiqueta}</span></button>`).join("");
  return `<div class="inicio-ambito-fila"><span class="inicio-ambito" role="status">Ámbito: <strong data-inicio-ambito>${esc(textoAmbitoInicio())}</strong></span>${botonCerrarInicio()}</div><div class="inicio-resumen-menu" aria-label="Resumen operativo">
    <section class="inicio-resumen-grupo" aria-labelledby="inicio-pry-titulo"><header><h3 id="inicio-pry-titulo">PROYECTOS</h3>${filtro}</header><div class="inicio-resumen-datos">${indicadores.slice(0,3).map(kpi).join("")}</div></section>
    <section class="inicio-resumen-grupo" aria-labelledby="inicio-req-titulo"><header><h3 id="inicio-req-titulo">REQUERIMIENTOS</h3></header><div class="inicio-resumen-datos">${indicadores.slice(3).map(kpi).join("")}</div></section>
    <section class="inicio-resumen-grupo" aria-labelledby="inicio-seg-titulo" data-inicio-seg><header><h3 id="inicio-seg-titulo">SEGUIMIENTOS</h3></header><div class="inicio-resumen-datos" aria-busy="true">${seg}</div></section>
  </div><div class="inicio-seg-estado muted xs" data-inicio-seg-estado role="status" hidden>No se pudieron consultar los seguimientos. <button type="button" class="btn ghost xs" data-inicio-seg-reintentar>Reintentar</button></div>`;
}
async function cargarResumenInicioSeg() {
  const grupo = $("[data-inicio-seg]");
  if (!grupo || !S.ctx || !hasToken()) return;
  const estado = $("[data-inicio-seg-estado]"), datos = grupo.querySelector(".inicio-resumen-datos");
  const clave = claveConsultaSeg(), vista = S.modo, ambito = ambitoInicio, revision = ++revisionResumenInicio;
  const proyectos = proyectosAmbitoInicio(ambito).map(p => p.id), ids = new Set(proyectos);
  const vigente = () => grupo.isConnected && location.hash === "#/inicio" && hasToken() && clave === claveConsultaSeg() && ambito === ambitoInicio && revision === revisionResumenInicio;
  const botones = [...grupo.querySelectorAll("[data-seg-prioridad-inicio]")];
  estado.hidden = true;
  datos.setAttribute("aria-busy", "true");
  for (const b of botones) { b.disabled = true; b.querySelector("b").textContent = "…"; }
  try {
    // Una lista vacía no debe llegar al servidor: allí significa todos los proyectos.
    const filas = proyectos.length ? await consultarSeguimientos({ consultar: api, vista, vigente, preparar: filasReporteSeguimientos, filtros: { estatus: estatusServidorAmbito(ambito), proyectos } }) : [];
    if (!vigente()) return;
    const totales = { atencion: 0, criticos: 0, porVencer: 0 };
    const vistos = new Set();
    for (const r of filas) {
      if (!ids.has(r.proyectoId) || !estatusEnAmbito(ambito, r.estatusId) || vistos.has(r.id)) continue;
      vistos.add(r.id);
      for (const prioridad of r.prioridades) if (Object.hasOwn(totales, prioridad)) totales[prioridad]++;
    }
    for (const b of botones) { b.querySelector("b").textContent = totales[b.dataset.segPrioridadInicio]; b.disabled = false; }
  } catch (error) {
    if (!vigente()) return;
    for (const b of botones) b.querySelector("b").textContent = "—";
    estado.hidden = false;
  } finally { if (vigente()) datos.setAttribute("aria-busy", "false"); }
}

// El resumen permanece montado. Sólo se reemplaza el área de resultados.
const esInicio = () => location.hash === "#/inicio";
const botonCerrarInicio = () => '<button type="button" class="btn xs inicio-cerrar" data-inicio-cerrar hidden>× Cerrar consulta</button>';
function criterioInicio(boton) {
  const d = boton.dataset;
  if (d.segPrioridadInicio && PRIORIDADES_SEG.some(([id]) => id === d.segPrioridadInicio)) return { tipo: "seguimientos", campo: "prioridad", valor: d.segPrioridadInicio };
  if (d.proestatus || d.resumen === "proyectos") return { tipo: "proyectos", campo: "ambito", valor: d.proestatus || "TODOS" };
  if (d.resumen) return { tipo: "proyectos", campo: "resumen", valor: d.resumen };
  return null;
}
function mismoCriterioInicio(a, b) {
  return !!a && !!b && a.tipo === b.tipo && a.campo === b.campo && a.valor === b.valor;
}
function restablecerConsultaInicio() {
  if (!consultaInicio) return;
  consultaInicio = null;
  Object.assign(S, { estatus: "TODOS", resumen: "proyectos", q: "", tipo: "" });
  TABLAS.pro.ids.clear();
  TABLAS.pro.vista = "";
}
function restablecerAmbitoInicio() {
  restablecerConsultaInicio();
  ambitoInicio = AMBITO_INICIO_PREDETERMINADO;
  contextoAmbitoInicio = "";
  revisionResumenInicio++;
}
function opcionesAmbito(filtro) {
  return [...filtro.querySelectorAll("[data-ambito-opcion]")];
}
function sincronizarBorradorAmbito(filtro) {
  const opciones = opcionesAmbito(filtro);
  const n = opciones.filter(opcion => opcion.checked).length;
  const todos = filtro.querySelector("[data-ambito-todos]");
  todos.checked = n === opciones.length;
  todos.indeterminate = n > 0 && n < opciones.length;
  filtro.querySelector("[data-ambito-aplicar]").disabled = n === 0;
}
function sincronizarFiltroAmbito(filtro) {
  for (const opcion of opcionesAmbito(filtro)) opcion.checked = estatusEnAmbito(ambitoInicio, opcion.value);
  sincronizarBorradorAmbito(filtro);
}
function aplicarAmbitoInicio(nuevo) {
  if (!nuevo || !esInicio() || nuevo === ambitoInicio) return;
  ambitoInicio = nuevo;
  actualizarAmbitoInicio();
  cargarResumenInicioSeg();
  if (!consultaInicio || consultaInicio.campo === "ambito") {
    consultaInicio = { tipo: "proyectos", campo: "ambito", valor: nuevo, contexto: claveConsultaSeg() };
    Object.assign(S, { resumen: "proyectos", q: "", tipo: "" });
  }
  // Se conserva el indicador REQ/SEG abierto, no se cambia al listado de proyectos.
  S.estatus = nuevo;
  S.det = null;
  TABLAS.pro.ids.clear();
  TABLAS.pro.vista = "";
  pintarConsultaInicio();
}
function conectarFiltroAmbitoInicio(filtro) {
  if (!filtro) return;
  sincronizarFiltroAmbito(filtro);
  filtro.addEventListener("toggle", () => {
    if (filtro.open) sincronizarFiltroAmbito(filtro);
  });
  filtro.addEventListener("change", e => {
    if (e.target.matches("[data-ambito-todos]")) {
      for (const opcion of opcionesAmbito(filtro)) opcion.checked = e.target.checked;
    }
    sincronizarBorradorAmbito(filtro);
  });
  filtro.querySelector("[data-ambito-aplicar]").addEventListener("click", () => {
    const nuevo = normalizarAmbito(opcionesAmbito(filtro).filter(opcion => opcion.checked).map(opcion => opcion.value));
    if (!nuevo) return;
    filtro.open = false;
    filtro.querySelector("summary")?.focus({ preventScroll: true });
    aplicarAmbitoInicio(nuevo);
  });
}
function marcarConsultaInicio() {
  const menu = $(".inicio-resumen-menu");
  if (!menu) return;
  for (const b of menu.querySelectorAll("button[data-resumen],button[data-proestatus],button[data-seg-prioridad-inicio]")) {
    const criterio = criterioInicio(b);
    const seleccionado = criterio?.campo === "ambito"
      ? (criterio.valor === "TODOS" ? ambitoInicio === "TODOS" : ambitoInicio !== "TODOS" && estatusEnAmbito(ambitoInicio, criterio.valor))
      : mismoCriterioInicio(consultaInicio, criterio);
    b.setAttribute("aria-pressed", String(seleccionado));
  }
  const filtro = menu.querySelector(".kpi-filtro");
  if (filtro) {
    filtro.classList.toggle("filtro-activo", ambitoInicio !== "TODOS" && ambitoInicio !== "EN_PROCESO");
    sincronizarFiltroAmbito(filtro);
  }
}
function medirBarraInicio() {
  const main = $("main.inicio");
  if (main) main.style.setProperty("--inicio-top", Math.ceil($(".topbar")?.getBoundingClientRect().height || 86) + "px");
}
window.addEventListener("resize", medirBarraInicio);
function pintarConsultaInicio() {
  const cont = $("#inicioConsulta");
  if (!cont || !esInicio()) return;
  if (consultaInicio && consultaInicio.contexto !== claveConsultaSeg()) restablecerConsultaInicio();
  const activo = !!consultaInicio;
  cont.hidden = !activo;
  const cerrar = $("[data-inicio-cerrar]");
  if (cerrar) cerrar.hidden = !activo;
  $("main")?.classList.toggle("inicio-con-consulta", activo);
  marcarConsultaInicio();
  if (!activo) { cont.replaceChildren(); return; }
  medirBarraInicio();
  if (consultaInicio.tipo === "proyectos") {
    S.estatus = ambitoInicio;
    pintarLista();
  }
  else pintarReporteSeguimientos({ destino: cont, prioridadInicio: consultaInicio.valor });
}
function abrirConsultaInicio(boton) {
  const criterio = criterioInicio(boton);
  if (!esInicio() || !criterio || boton.disabled) return;
  const filtro = boton.closest(".kpi-filtro");
  if (filtro) { filtro.open = false; filtro.querySelector("summary")?.focus({ preventScroll: true }); }
  if (mismoCriterioInicio(consultaInicio, criterio)) { cerrarConsultaInicio(); return; }
  if (criterio.campo === "ambito" && ambitoInicio !== criterio.valor) {
    ambitoInicio = criterio.valor;
    actualizarAmbitoInicio();
    cargarResumenInicioSeg();
  }
  consultaInicio = { ...criterio, contexto: claveConsultaSeg() };
  S.det = null;
  Object.assign(S, {
    estatus: ambitoInicio,
    resumen: criterio.campo === "resumen" ? criterio.valor : "proyectos", q: "", tipo: ""
  });
  TABLAS.pro.ids.clear();
  TABLAS.pro.vista = "";
  pintarConsultaInicio();
}
function cerrarConsultaInicio() {
  const menu = $(".inicio-resumen-menu");
  const seleccionado = menu && [...menu.querySelectorAll("button[aria-pressed=true]")].find(b => !b.closest(".kpi-filtro") && mismoCriterioInicio(consultaInicio, criterioInicio(b))) || menu?.querySelector(".kpi-filtro summary");
  restablecerConsultaInicio();
  pintarConsultaInicio();
  seleccionado?.focus({ preventScroll: true });
  // El cierre restituye la posición del resumen, incluso después de desplazarse por la consulta.
  menu?.scrollIntoView({ block: "nearest", behavior: "auto" });
}
function tituloConsultaProInicio() {
  if (S.resumen === "entregados") return "Proyectos con requerimientos por revisar";
  if (S.resumen === "vencidos") return "Proyectos con requerimientos vencidos";
  if (S.resumen === "porVencer") return `Proyectos con requerimientos que vencen en ${S.ctx.reglas?.diasRiesgo || 3} días`;
  if (S.estatus !== "TODOS") return `Proyectos · ${etiquetaAmbitoInicio(S.estatus)}`;
  return MODOS[S.modo].lista;
}

const COLS_PRO = [
  { id: "folio", t: "Folio", valor: p => p.folio },
  { id: "nombre", t: "Proyecto", valor: p => p.nombre + (esReferenciado(p)?" · Referenciado":"") },
  { id: "estatus", t: "Estatus", valor: etiquetaEstatus },
  { id: "alcance", t: "Vinculación (alcance de consulta)", valor: p => S.modo==="INSTANCIA"?etiquetaAlcance(p):"" },
  { id: "tipo", t: "Tipo", valor: p => tipoPry(p.tipoProyectoClave) },
  { id: "descripcion", t: "Descripción", valor: p => p.descripcion || "" },
  { id: "responsable", t: "Responsable", valor: p => responsable(p) || "Sin asignar" },
  { id: "instancias", t: "Instancias otorgantes", valor: p => otorgantesDe(p).map(insEtq).filter(Boolean).join("; ") },
  { id: "alta", t: "Fecha de alta", valor: p => p.fechaAlta ? fecha(p.fechaAlta) : "", orden: p => fechaOrden(p.fechaAlta) },
  { id: "compromiso", t: "Fecha compromiso", valor: p => p.fechaCompromiso ? fecha(p.fechaCompromiso) : "", orden: p => fechaOrden(p.fechaCompromiso) },
  { id: "actualizacion", t: "Fecha de actualización", valor: p => p.fechaActualizacion ? fecha(p.fechaActualizacion) : "", orden: p => fechaOrden(p.fechaActualizacion) },
  { id: "monto", t: "Monto (MXN)", valor: p => Number.isFinite(p.valor) ? p.valor : "", orden: p => Number(p.valor) || 0, n: true },
  { id: "avance", t: "Avance (%)", valor: p => p.checklist?.aplicables ? Math.round((p.checklist.validados || 0) / p.checklist.aplicables * 100) : "", n: true },
  ...[["total", "Total de requerimientos"], ["aplicables", "Req. aplicables"], ["validados", "Validados"], ["entregados", "Por revisar"], ["observados", "Observados"], ["vencidos", "Vencidos"], ["porVencer", "Por vencer"]].map(([id, t]) =>
    ({ id, t, n: true, valor: p => Number(p.checklist?.[id]) || 0 })),
  { id: "semaforo", t: "Semáforo", valor: p => ({ ROJO: "Rojo", AMARILLO: "Amarillo", VERDE: "Verde" })[p.semaforo] || "" }
];
const configuracionPro = {
  modo: "tarjetas", columnas: [...COLS_PRO],
  visibles: new Set(["folio", "nombre", "estatus", "responsable", "avance", "vencidos"])
};
const columnasPro = () => configuracionPro.columnas.filter(c => configuracionPro.visibles.has(c.id));
const valorPro = (c, p) => esReferenciado(p)&&["responsable","instancias","tipo","alta","compromiso","monto","descripcion","actualizacion"].includes(c.id) ? "" : c.valor(p) ?? "";
const proyectosVisibles = () => filasTabla("pro", S.proyectos.filter(p => enEstatus(p) && enResumen(p) && coincide(p) && (S.modo!=="INSTANCIA" || !filtroAlcanceProyecto || (esReferenciado(p)?"REFERENCIADO":"VINCULADO")===filtroAlcanceProyecto) && (configuracionPro.modo!=="hitos" || !esReferenciado(p))), columnasPro(), valorPro);
const proyectosExportables = lista => TABLAS.pro.ids.size && !TABLAS.pro.vista ? lista.filter(p => TABLAS.pro.ids.has(p.id)) : lista;

function selectorColumnasPro() {
  const { columnas, visibles } = configuracionPro;
  return columnas.map(({ id, t }, i) => `<li>
    <label class="check"><input type="checkbox" data-pro-col="${id}" ${visibles.has(id) ? "checked" : ""} ${visibles.has(id) && visibles.size === 1 ? "disabled" : ""}> ${esc(t)}</label>
    <button type="button" class="rt-btn" data-pro-mover="${id}" data-paso="-1" aria-label="Subir ${esc(t)}" ${i ? "" : "disabled"}>↑</button>
    <button type="button" class="rt-btn" data-pro-mover="${id}" data-paso="1" aria-label="Bajar ${esc(t)}" ${i < columnas.length - 1 ? "" : "disabled"}>↓</button></li>`).join("");
}

function tablaProyectos(lista) {
  const columnas = columnasPro();
  const abrir = columnas.find(c => c.id === "nombre") || columnas.find(c => c.id === "folio") || columnas[0];
  return `<div class="rtable proyectos-tabla" tabindex="0" role="region" aria-label="Tabla de proyectos"><table aria-label="Proyectos">
    ${cabeceraTabla("pro", columnas)}
    <tbody>${lista.map((p, i) => `<tr data-pro-fila="${esc(p.id)}" class="${TABLAS.pro.ids.has(p.id) ? "sel" : ""}">
      ${celdasSeleccion("pro", p.id, i, p.nombre || p.folio)}
      ${columnas.map(c => {
        const valor = valorPro(c, p);
        const texto = valor === "" ? "—" : c.id === "monto" ? pesos(valor) : c.id === "avance" ? `${valor}%` : valor;
        const contenido = c.id === "estatus" ? chipEstatus(p) : esc(texto);
        return `<td class="${c.n ? "num" : c.id === "nombre" ? "pro-tabla-nombre" : ""}">${c === abrir ? `<button type="button" class="pro-tabla-abrir" data-pry="${esc(p.id)}" aria-label="Abrir ${esc(p.nombre || p.folio)}">${contenido}</button>` : contenido}</td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function actualizarAlcancePro(lista = proyectosVisibles()) {
  const n = proyectosExportables(lista).length;
  const marcados = lista.filter(p => TABLAS.pro.ids.has(p.id)).length;
  $("#proAlcance").textContent = `${marcados ? `${marcados} seleccionados · ` : ""}${n} para exportar`;
  document.querySelectorAll("[data-proexp]").forEach(b => b.disabled = n === 0);
}

function pintarLista() {
  const integrado = esInicio() && consultaInicio?.tipo === "proyectos" && !!$("#inicioConsulta");
  if (esInicio() && !integrado) { pintarBienvenida(); return; }
  if (!integrado) {
    document.querySelector("main")?.classList.remove("inicio");
    document.querySelector("main")?.classList.toggle("ancho", configuracionPro.modo !== "tarjetas");
  }
  const P = S.proyectos, M = MODOS[S.modo];
  const filtros = [["TODOS", "Todos"], ...Object.entries(ESTATUS), ["SIN_ASIGNAR", "Sin asignar"]];
  const tipos = S.ctx.catalogos?.tiposProyecto || [];
  (integrado ? $("#inicioConsulta") : $("#view")).innerHTML = `
    <section class="hero">
      <div class="row wrap"><h1 style="margin-right:auto" ${integrado ? "data-inicio-titulo-pro" : ""}>${esc(integrado ? tituloConsultaProInicio() : M.lista)}</h1><div class="proyectos-exportar" role="group" aria-label="Exportar proyectos de la consulta">${botonesExportar("data-proexp")}</div></div>
      ${M.sub && !integrado ? `<p class="muted">${M.sub}</p>` : ""}
      ${integrado ? "" : resumenProyectos()}
    </section>
    ${integrado ? "" : bloqueHoy()}
    <div class="buscar">
      ${P.length ? `<div class="rt-search pro-buscar"><input type="search" id="fBuscar" placeholder="Buscar folio, nombre, instancia${S.modo === "DIRECCION" ? ", responsable" : ""}…" value="${esc(S.q)}" autocomplete="off" enterkeyhint="search" aria-label="Buscar proyectos"><button type="button" class="rt-clear" data-pro-limpiar aria-label="Limpiar búsqueda" ${S.q ? "" : "hidden"}>×</button></div>
      ${integrado ? "" : `<select id="fEstatus" aria-label="Estatus del proyecto">
        ${filtros.map(([k, t]) => `<option value="${esc(k)}" ${S.estatus === k ? "selected" : ""}>${esc(t)}</option>`).join("")}
      </select>`}
      ${tipos.length > 1 ? `<select id="fTipo" aria-label="Tipo de proyecto"><option value="">Todos los tipos</option>${tipos.map(t => `<option value="${esc(t.clave)}" ${S.tipo === t.clave ? "selected" : ""}>${esc(t.etiqueta)}</option>`).join("")}</select>` : ""}` : ""}
    ${S.modo==="INSTANCIA" ? `<select id="fAlcanceProyecto" aria-label="Alcance de consulta"><option value="" ${!filtroAlcanceProyecto?"selected":""}>Todos los accesos</option><option value="VINCULADO" ${filtroAlcanceProyecto==="VINCULADO"?"selected":""}>Vinculados</option><option value="REFERENCIADO" ${filtroAlcanceProyecto==="REFERENCIADO"?"selected":""}>Referenciados</option></select>` : ""}
    </div>
    <nav class="tabs tabs-azules" aria-label="Vista de proyectos">
      ${["tarjetas", "tabla", "hitos"].map(v => `<button type="button" class="${configuracionPro.modo === v ? "on" : ""}" data-pro-vista="${v}" aria-pressed="${configuracionPro.modo === v}">${v === "hitos" ? "Reporte por hitos" : v === "tabla" ? "Tabla" : "Tarjetas"}</button>`).join("")}
    </nav>
    <div class="pro-tabla-bar">
      ${configuracionPro.modo !== "tarjetas" ? filtroSeleccionHTML("pro") : ""}
      ${configuracionPro.modo === "hitos" ? `<button type="button" class="rt-btn" data-hitos-actualizar>Actualizar hitos</button><span class="muted xs" id="hitosProgreso" aria-live="polite"></span>` : ""}
      ${configuracionPro.modo === "tabla" ? `<button type="button" class="rt-btn" data-pro-columnas aria-controls="proColumnas" aria-expanded="false">Columnas</button>` : ""}
      <span id="conteo" class="conteo" aria-live="polite"></span><span id="proAlcance" class="muted xs" aria-live="polite"></span>
    </div>
    ${configuracionPro.modo === "tabla" ? `<section class="pro-columnas" id="proColumnas" aria-label="Mostrar y ordenar columnas" hidden><p class="muted xs">Marca las columnas que quieres mostrar. Usa las flechas para cambiar su orden.</p><ul>${selectorColumnasPro()}</ul></section>` : ""}
    <section class="cards" id="cards"><div id="proTabla"></div></section>`;
  pintarTarjetas();
}


// El reporte comparte lista autorizada, filtros y casillas; los detalles siempre llevan la vista activa.
const REP_HITOS = { datos: new Map(), errores: new Map(), cargando: false, revision: 0, contexto: '' };
const claveReporteHitos = () => JSON.stringify([S.modo, S.ctx?.eo?.id || S.ctx?.enteOperador?.id || S.ctx?.eo?.codigoEO || S.ctx?.enteOperador?.codigoEO || S.ctx?.codigoEO || '', usr().memberId || usr().id || S.ctx?.memberId || usr().email || '']);
function reiniciarReporteHitos() {
  REP_HITOS.revision++; REP_HITOS.contexto = claveReporteHitos();
  REP_HITOS.datos.clear(); REP_HITOS.errores.clear(); REP_HITOS.cargando = false;
}
function tablaReporteHitos(lista) {
  return `<div class="rtable rh-table" tabindex="0" role="region" aria-label="Reporte por hitos"><table>
    <thead><tr><th class="rt-casilla"><input type="checkbox" data-tabla-todas="pro" aria-label="Seleccionar o deseleccionar los registros visibles"></th><th class="rt-numero">No.</th><th>Código</th><th>Proyecto</th><th>Estatus</th><th>Cadena de hitos</th></tr></thead>
    <tbody>${lista.map((p, i) => {
      const hitos = REP_HITOS.datos.get(p.id)?.hitos;
      const estado = hitos ? COLORES_HITOS[estatusHitos(hitos)] : null;
      return `<tr data-pro-fila="${esc(p.id)}" class="${TABLAS.pro.ids.has(p.id) ? 'sel' : ''}">${celdasSeleccion('pro', p.id, i, p.nombre || p.folio)}<td>${esc(p.folio)}</td><td><button type="button" class="pro-tabla-abrir" data-pry="${esc(p.id)}">${esc(p.nombre)}</button></td><td>${estado ? `<span class="rh-status" style="--hc:${estado.color}">${estado.texto}</span><small class="muted xs" style="display:block">${hitos.filter(h => h.cumplido).length} de ${hitos.length} cumplidos</small>` : `<span class="muted xs">${REP_HITOS.errores.has(p.id) ? 'No se pudo consultar. Actualiza los hitos.' : 'Cargando…'}</span>`}</td><td>${hitos ? cadenaHitosReporte(hitos) : '—'}</td></tr>`;
    }).join('')}</tbody></table></div>`;
}
async function cargarHitosVista() {
  if (REP_HITOS.contexto !== claveReporteHitos()) reiniciarReporteHitos();
  const progreso = $('#hitosProgreso');
  const carteraHitos=S.proyectos.filter(p=>!esReferenciado(p));
  if (progreso) progreso.textContent = `${REP_HITOS.datos.size} de ${carteraHitos.length} consultados${REP_HITOS.errores.size ? ` · ${REP_HITOS.errores.size} sin consultar` : ''}`;
  if (REP_HITOS.cargando || REP_HITOS.datos.size + REP_HITOS.errores.size === carteraHitos.length) return;
  const revision = REP_HITOS.revision, clave = claveReporteHitos(), vista = S.modo;
  const vigente = () => revision === REP_HITOS.revision && clave === claveReporteHitos();
  REP_HITOS.cargando = true;
  try {
    await consultarHitosPermitidos(carteraHitos, { vista, consultar: api, vigente, alRecibir: (id, datos, error) => {
      if (datos) REP_HITOS.datos.set(id, datos); else REP_HITOS.errores.set(id, error);
      if (configuracionPro.modo === 'hitos' && $('#proTabla')) pintarTarjetas();
    } });
  } catch (error) { if (!(error instanceof ConsultaHitosCancelada)) aviso(error.message, 'bad'); }
  finally { if (vigente()) REP_HITOS.cargando = false; }
}
async function exportarHitosApp(tipo, boton) {
  if (boton?.disabled) return;
  const proyectos = proyectosExportables(proyectosVisibles());
  if (!proyectos.length) { aviso('No hay proyectos para exportar.', 'bad'); return; }
  const vista = S.modo, clave = claveReporteHitos();
  const opciones = { base: `Hitos_GESTION_${vista}_${hoyYmd()}`, entidad: S.ctx?.eo?.nombre || S.ctx?.enteOperador?.nombre || '', autor: nombreMostrar(), vista: MODOS[vista].t, alcance: `${proyectos.length} proyectos · ${esInicio() ? `Ámbito: ${etiquetaAmbitoInicio(ambitoInicio)} · ` : ""}${S.q.trim() ? `Búsqueda: ${S.q.trim()} · ` : ''}${TABLAS.pro.ids.size ? 'Selección y filtros actuales' : 'Filtros actuales'}`, cargarPdf: cargarJsPdfApp, descargar: (blob, nombre) => { if (clave !== claveReporteHitos()) throw new ConsultaHitosCancelada(); descargarArchivo(blob, nombre); } };
  if (boton) boton.disabled = true;
  try {
    await tarea(async () => {
      const vigente = () => clave === claveReporteHitos();
      const registros = await prepararReporteHitos(proyectos, { vista, consultar: api, vigente });
      if (!vigente()) throw new ConsultaHitosCancelada();
      await generarReporteHitos(tipo, registros, opciones);
    }, { mensajeCarga: 'Validando el alcance y preparando el reporte por hitos…' });
  } finally { if (boton?.isConnected) boton.disabled = false; }
}

// Actividades de hoy (Programación), como en NEXUS.
function bloqueHoy() {
  const hoy = deHoy(S.ctx);
  if (!hoy.length) return "";
  return `<section class="hoy"><div class="row"><h3>Actividades de hoy</h3><a href="#/programacion" class="sm">Ver programación ›</a></div>
    ${hoy.slice(0, 4).map(a => `<a class="hoy-item ${origenDe(a) === "USUARIO" ? "propia" : ""}" href="#/programacion/${encodeURIComponent(idDe(a))}"><span class="prg-hora">${esc(hora(a))}</span><i style="--c:${colorDe(a)}"></i><span class="prg-copy"><b>${cumplida(a) ? "✓ " : ""}${esc(titulo(a))}</b><span>${esc([origenDe(a) === "USUARIO" ? "Propia" : "Requerida", tipoDe(a), a.proyectoFolio].filter(Boolean).join(" · "))}</span></span></a>`).join("")}
    ${hoy.length > 4 ? `<p class="muted xs">y ${hoy.length - 4} más</p>` : ""}</section>`;
}

function pintarTarjetas() {
  if (!$("#proTabla")) return;
  const titulo = $("[data-inicio-titulo-pro]");
  if (titulo) titulo.textContent = tituloConsultaProInicio();
  const lista = proyectosVisibles();
  $("#conteo").textContent = `${lista.length} proyecto${lista.length === 1 ? "" : "s"}`;
  repintarTabla("pro", () => lista.length ? (configuracionPro.modo === "hitos" ? tablaReporteHitos(lista) : configuracionPro.modo === "tabla" ? tablaProyectos(lista) : lista.map(tarjetaProyecto).join(""))
    : `<div class="empty">${!S.proyectos.length ? (S.modo === "OPERACION" ? "Aún no tienes proyectos asignados. El administrador te los asigna desde el panel." : "No hay proyectos para mostrar.") : "Sin proyectos en este filtro."}</div>`);
  actualizarAlcancePro(lista);
  if (configuracionPro.modo === "hitos") cargarHitosVista();
}

function tarjetaProyecto(p) {
  const c = p.checklist || {};
  const pct = c.aplicables ? Math.round((c.validados / c.aplicables) * 100) : 0;
  const asignado = S.modo === "DIRECCION" ? responsable(p) : "";
  return `<button type="button" class="card pry" data-pry="${esc(p.id)}">
    <span class="pry-titulo${S.modo==="INSTANCIA"?" pry-titulo-alcance":""}">
      <strong>${esc(p.nombre)}</strong>
      ${S.modo==="INSTANCIA"?`<span class="chip pry-alcance">${etiquetaAlcance(p)}</span>`:""}${chipEstatus(p)}
    </span>
    <span class="pry-datos">
      <span class="pry-meta">
        <span class="dot ${p.semaforo === "ROJO" ? "bad" : p.semaforo === "AMARILLO" ? "amber" : "ok"}" role="img" aria-label="Semáforo: ${p.semaforo === "ROJO" ? "rojo" : p.semaforo === "AMARILLO" ? "amarillo" : "verde"}"></span>
        <span class="folio">${esc(p.folio)}</span>
        ${asignado ? `<span class="muted">· ${esc(asignado)}</span>` : ""}
      </span>
      ${c.total ? `<span class="pry-avance">
        <span class="bar" aria-hidden="true"><span style="width:${pct}%"></span></span>
        <span>${c.validados}/${c.aplicables} validados</span>
      </span>
      ${c.entregados || c.vencidos || c.observados ? `<span class="badges">${c.entregados ? `<span class="chip warn">${c.entregados} por revisar</span>` : ""}${c.vencidos ? `<span class="chip bad">${c.vencidos} vencidos</span>` : ""}${c.observados ? `<span class="chip">${c.observados} observados</span>` : ""}</span>` : ""}` : `<span class="muted">${esReferenciado(p)?"Sin requerimientos referenciados":"Sin checklist"}</span>`}
    </span>
  </button>`;
}

// ── Proyecto ─────────────────────────────────────────────────
async function abrirProyecto(id, { silencioso = false } = {}) {
  if (!silencioso) $("#view").innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
  const vista = S.modo, rutaProyecto = location.hash;
  const r = await tarea(() => api("PROYECTO", { proyectoId: id, vista }));
  if (rutaProyecto !== location.hash || vista !== S.modo) return;
  if (!r) { location.hash = "#/"; return; }
  prepararTablasProyecto(r.proyecto.id);
  S.det = r;
  if(!silencioso&&esReferenciado(r.proyecto)&&S.tab==="checklist"&&!r.checklist.length&&r.seguimiento.length)S.tab="seguimiento";
  if (REP_SEG?.aplicados) actualizarFilasConsultaSeg(id, filasReporteSeguimientos(r, r.proyecto));
  const i = S.proyectos.findIndex(p => p.id === id);
  if (i >= 0) S.proyectos[i] = r.proyecto;
  pintarProyecto();
}

// Sólo en la vista Operación se trabaja el checklist; Dirección e Instancia son de consulta.
const editable = () => S.modo === "OPERACION";
// El backend autoriza el registro en el proyecto visible.
const puedeAnotar = () => S.det?.puedeRegistrarSeguimiento === true;

function pintarProyecto() {
  const p = S.det.proyecto;
  const parcial=esReferenciado(p);
  if(parcial&&!["checklist","seguimiento"].includes(S.tab)) S.tab="checklist";
  const tabs = [["checklist", `Checklist${p.checklist?.entregados ? ` <span class="badge">${p.checklist.entregados}</span>` : ""}`], ["seguimiento", "Seguimiento"], ["agenda", `Agenda${pendientesAgenda(p.id) ? ` <span class="badge">${pendientesAgenda(p.id)}</span>` : ""}`], ["ficha", "Ficha"]].filter(([k])=>!parcial||["checklist","seguimiento"].includes(k));
  $("#view").innerHTML = `
    <section class="pry-head">
      <a class="back" href="${consultaInicio?.contexto === claveConsultaSeg() ? "#/inicio" : "#/"}">‹ ${consultaInicio?.contexto === claveConsultaSeg() ? "Volver al resumen" : MODOS[S.modo].lista}</a>
      <div class="row"><span class="folio">${esc(p.folio)}</span>${chipEstatus(p)}</div>
      <h1>${esc(p.nombre)}</h1>
      <div class="row wrap">
        <p class="muted sm">${parcial?"Proyecto referenciado · Consulta limitada a los registros en los que participa tu instancia.":"El administrador actualiza el estatus en el panel."}</p>
      </div>
    </section>
    ${vistaHitos()}
    <nav class="tabs tabs-azules" aria-label="Secciones del proyecto">${tabs.map(([k, t]) => `<button class="${S.tab === k ? "on" : ""}" aria-pressed="${S.tab === k}" data-tab="${k}">${t}</button>`).join("")}</nav>
    <section id="tabBody">${{ checklist: vistaChecklist, seguimiento: vistaSeguimiento, agenda: vistaAgenda, ficha: vistaFicha }[S.tab]()}</section>`;
  actualizarCasillaCabecera($("#tabBody"));
  const tarjeta = $("#segNuevo");
  if (tarjeta) vigilarGuardado(tarjeta, $("#segGuardar"), () => $("#segNota").value.trim());
}

// ── Curva de avance del expediente ───────────────────────────
// Planificada: requerimientos aplicables acumulados por fecha compromiso.
// Real: requerimientos validados acumulados por fecha de validación.
// Sólo ve el alcance que ya trae S.det.checklist (el servidor filtra por rol).
const DIA_MS = 86400000;
const diaDe = v => { const d = new Date(v); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
const CURVA = { d: null, sel: null, pid: null };

function curvaDatos(items, fechaProy) {
  const aplic = items.filter(x => x.estado !== "NO_APLICA");
  const N = aplic.length;
  if (!N) return null;
  const plan = aplic.filter(x => x.fechaCompromiso).map(x => diaDe(x.fechaCompromiso));
  const real = aplic.filter(x => x.estado === "VALIDADO" && x.fechaValidacion).map(x => diaDe(x.fechaValidacion));
  const hoy = diaDe(new Date());
  const pf = fechaProy ? diaDe(fechaProy) : null;
  const todas = [...plan, ...real, hoy, ...(pf ? [pf] : [])];
  const ini = Math.min(...todas), fin = Math.max(...todas);
  const paso = Math.max(DIA_MS, Math.ceil((fin - ini) / 60 / DIA_MS) * DIA_MS);
  const ts = [];
  for (let t = ini; t <= fin; t += paso) ts.push(t);
  if (ts[ts.length - 1] !== fin) ts.push(fin);
  const cuenta = (lista, t) => lista.filter(v => v <= t).length;
  const serie = ts.map(t => ({ t, plan: cuenta(plan, t), real: t <= hoy ? cuenta(real, t) : null }));
  return { N, ini, fin, hoy, pf, serie, items: aplic, W: Math.max(260, ($("#tabBody")?.clientWidth || $("#view")?.clientWidth || window.innerWidth) - 26), H: 130, L: 30, R: 10, T: 14, B: 22 };
}

function curvaHTML(items, p) {
  if (CURVA.pid !== p.id) { CURVA.pid = p.id; CURVA.sel = null; }
  const c = curvaDatos(items, p.fechaCompromiso);
  if (!c) return "";
  CURVA.d = c;
  const X = t => c.L + (t - c.ini) / Math.max(1, c.fin - c.ini) * (c.W - c.L - c.R);
  const Y = n => c.H - c.B - (n / c.N) * (c.H - c.B - c.T);
  const ruta = k => {
    let d = "", abre = false;
    for (const s of c.serie) {
      if (s[k] === null) break;
      d += `${abre ? "L" : "M"}${X(s.t).toFixed(1)},${Y(s[k]).toFixed(1)} `;
      abre = true;
    }
    return d;
  };
  const yArriba = c.H - c.B, xDer = c.W - c.R;
  const banda = c.pf ? (() => {
    const x0 = X(Math.max(c.ini, c.pf - 15 * DIA_MS)), x1 = X(c.pf);
    return `<rect x="${x0.toFixed(1)}" y="${c.T}" width="${Math.max(0, x1 - x0).toFixed(1)}" height="${yArriba - c.T}" fill="rgba(201,138,18,.14)"/>`;
  })() : "";
  const linea = c.pf ? `<line x1="${X(c.pf).toFixed(1)}" x2="${X(c.pf).toFixed(1)}" y1="${c.T}" y2="${yArriba}" stroke="#15253d" stroke-dasharray="4 3"/>
    <text x="${(X(c.pf) - 4).toFixed(1)}" y="${c.T + 10}" text-anchor="end" font-size="10" fill="#15253d">Expediente ${esc(fecha(p.fechaCompromiso))}</text>` : "";
  const hoyX = X(c.hoy).toFixed(1);
  const ejes = [0, c.N / 2, c.N].map(n => `<line x1="${c.L}" x2="${xDer}" y1="${Y(n).toFixed(1)}" y2="${Y(n).toFixed(1)}" stroke="#e9eef5"/>
    <text x="${c.L - 6}" y="${(Y(n) + 3).toFixed(1)}" text-anchor="end" font-size="10" fill="#748096">${Math.round(n)}</text>`).join("");
  const etqX = `<text x="${c.L}" y="${c.H - 8}" font-size="10" fill="#748096">${esc(fecha(c.ini))}</text>
    <text x="${xDer}" y="${c.H - 8}" text-anchor="end" font-size="10" fill="#748096">${esc(fecha(c.fin))}</text>`;
  const pct = Math.round(c.items.filter(x => x.estado === "VALIDADO").length / c.N * 100);
  return `<div class="curva-box">
    <div class="curva-cabecera"><b>Avance del expediente</b><span class="muted">Planificado vs. real · ${c.N} aplicables</span><strong>${pct}% validado</strong></div>
    <div class="curva-wrap" id="curvaWrap">
      <svg viewBox="0 0 ${c.W} ${c.H}" class="curva" role="img" aria-label="Curva de avance">
        ${ejes}${banda}${linea}
        <line x1="${hoyX}" x2="${hoyX}" y1="${c.T}" y2="${yArriba}" stroke="#748096" stroke-width=".8"/>
        <path d="${ruta("plan")}" fill="none" stroke="#748096" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="${ruta("real")}" fill="none" stroke="#2478d2" stroke-width="2.4"/>
        ${etqX}
        <rect x="${c.L}" y="${c.T}" width="${c.W - c.L - c.R}" height="${yArriba - c.T}" fill="transparent" style="cursor:pointer" onpointermove="curvaMover(event)" onpointerdown="curvaClic(event)" onpointerleave="curvaSalir()"/>
      </svg>
      <div class="curva-tip" id="curvaTip" hidden></div>
    </div>
    <div class="curva-leyenda sm muted"><span><i class="sw sw-plan"></i>Planificado</span><span><i class="sw sw-real"></i>Real</span><span><i class="sw sw-exp"></i>Expediente (${esc(fecha(p.fechaCompromiso))})</span></div>
    <div id="curvaDet">${curvaDetalle()}</div>
  </div>`;
}

let curvaResize;
window.addEventListener("resize", () => {
  clearTimeout(curvaResize);
  curvaResize = setTimeout(() => {
    const box = document.querySelector(".curva-box");
    if (box && S.det?.proyecto) box.outerHTML = curvaHTML(S.det.checklist, S.det.proyecto);
  }, 120);
});

function curvaPunto(e) {
  const c = CURVA.d, svg = e.currentTarget.ownerSVGElement, r = svg.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width * c.W;
  const t = c.ini + (px - c.L) / Math.max(1, c.W - c.L - c.R) * Math.max(1, c.fin - c.ini);
  let s = c.serie[0];
  for (const q of c.serie) if (Math.abs(q.t - t) < Math.abs(s.t - t)) s = q;
  return s;
}
function curvaMover(e) {
  const c = CURVA.d, s = curvaPunto(e), tip = $("#curvaTip"), w = $("#curvaWrap").getBoundingClientRect();
  tip.hidden = false;
  tip.innerHTML = `<b>${esc(fecha(s.t))}</b><br>Planificado: ${s.plan} de ${c.N}${s.real !== null ? `<br>Validado: ${s.real} de ${c.N}` : ""}`;
  tip.style.left = `${Math.min(w.width - 170, Math.max(0, e.clientX - w.left + 10))}px`;
}
function curvaSalir() { const tip = $("#curvaTip"); if (tip) tip.hidden = true; }
function curvaClic(e) {
  const s = curvaPunto(e);
  curvaMover(e);
  CURVA.sel = CURVA.sel === s.t ? null : s.t;
  const el = $("#curvaDet"); if (el) el.innerHTML = curvaDetalle();
}
function curvaDetalle() {
  if (!CURVA.d || CURVA.sel === null) return "";
  const c = CURVA.d, t = CURVA.sel;
  const pend = c.items
    .filter(x => x.estado !== "VALIDADO" && x.fechaCompromiso && diaDe(x.fechaCompromiso) <= t)
    .sort((a, b) => diaDe(a.fechaCompromiso) - diaDe(b.fechaCompromiso));
  return `<div class="curva-det"><b>Al ${esc(fecha(t))}: ${pend.length} sin validar</b>
    ${pend.length ? `<ul>${pend.map(x => `<li><b>${esc(x.etiqueta)}</b> <span class="muted sm">· ${esc(insEtq(x.instanciaId) || "Sin instancia")} · compromiso ${esc(fecha(x.fechaCompromiso))} · ${esc(ESTADOS[x.estado]?.t || x.estado)}</span></li>`).join("")}</ul>` : `<p class="muted sm">Nada pendiente a esa fecha.</p>`}
  </div>`;
}

// ── Controles compartidos de las tablas del proyecto ─────────
const VISTAS_SELECCION = { "": "Todos los registros", seleccionados: "Seleccionados", restantes: "No seleccionados" };
const FILTROS_RAPIDOS_REQ = { TODOS: "Todos", REVISAR: "Por revisar", VENCIDOS: "Vencidos", ABIERTOS: "Sin validar" };
const TABLAS = { reporteSeg: {}, req: {}, seg: {}, pro: { ids: new Set(), vista: "", columna: "", sentido: 1 } };
let pintarTablaReporteSeg = () => {};
const pintarTabla = tipo => ({ pro: pintarTarjetas, req: pintarReqTabla, seg: pintarSegTabla, reporteSeg: pintarTablaReporteSeg }[tipo])();
const ordenTexto = new Intl.Collator("es-MX", { numeric: true, sensitivity: "base" });
let contextoTablas;

function prepararTablasProyecto(id) {
  const contexto = JSON.stringify([S.modo, id]);
  if (contexto === contextoTablas) return;
  contextoTablas = contexto;
  S.segInst = "";
  for (const tabla of [TABLAS.req, TABLAS.seg]) {
    Object.assign(tabla, { ids: new Set(), vista: "", columna: "", sentido: 1 });
  }
}
function filtroSeleccionHTML(tipo) {
  return `<select class="rt-sel" data-tabla-vista="${tipo}" aria-label="Filtrar por selección">${Object.entries(VISTAS_SELECCION).map(([valor, texto]) =>
    `<option value="${valor}" ${TABLAS[tipo].vista === valor ? "selected" : ""}>${texto}</option>`).join("")}</select>`;
}
function filasTabla(tipo, registros, columnas, valor) {
  const { ids, vista, columna, sentido } = TABLAS[tipo];
  const visibles = registros.filter(x => !vista || ids.has(x.id) === (vista === "seleccionados"));
  const criterio = columnas.find(c => c.id === columna);
  if (!criterio) return visibles;
  return visibles.map(registro => ({
    registro, clave: (criterio.orden ? criterio.orden(registro) : valor(criterio, registro)) ?? ""
  })).sort((a, b) => sentido * (criterio.orden ? a.clave - b.clave : ordenTexto.compare(a.clave, b.clave)))
    .map(x => x.registro);
}
function fechaOrden(valor) { return Date.parse(valor) || 0; }

function cabeceraTabla(tipo, cols, detalle = "") {
  const { columna, sentido } = TABLAS[tipo];
  return `<thead><tr><th scope="col" class="rt-casilla"><input type="checkbox" data-tabla-todas="${tipo}" aria-label="Seleccionar o deseleccionar los registros visibles"></th>
    <th scope="col" class="rt-numero">No.</th>
    ${cols.map(c => {
      const activa = columna === c.id;
      const asc = sentido === 1;
      const direccion = activa && asc ? "Z a A" : "A a Z";
      return `<th scope="col" class="${c.n ? "num" : ""}" ${activa ? `aria-sort="${asc ? "ascending" : "descending"}"` : ""}>
        <button type="button" class="rt-orden" data-tabla-orden="${tipo}" data-columna="${c.id}" aria-label="${esc(c.t)}. Ordenar de ${direccion}" title="Ordenar de ${direccion}">${esc(c.t)} <span aria-hidden="true">${activa ? (asc ? "↑" : "↓") : "↕"}</span></button>
      </th>`;
    }).join("")}${detalle ? `<th scope="col">${detalle}</th>` : ""}</tr></thead>`;
}
function celdasSeleccion(tipo, id, indice, nombre) {
  return `<td class="rt-casilla"><input type="checkbox" data-tabla-fila="${tipo}" value="${esc(id)}" aria-label="Seleccionar ${esc(nombre)}" ${TABLAS[tipo].ids.has(id) ? "checked" : ""}></td>
    <td class="rt-numero">${indice + 1}</td>`;
}
function actualizarCasillaCabecera(contenedor) {
  const todas = contenedor.querySelector("[data-tabla-todas]");
  if (!todas) return;
  const filas = [...contenedor.querySelectorAll("[data-tabla-fila]")];
  todas.checked = filas.every(fila => fila.checked);
  todas.indeterminate = !todas.checked && filas.some(fila => fila.checked);
}
function repintarTabla(tipo, html) {
  const el = $(`#${tipo}Tabla`);
  if (!el) return;
  const scroll = el.querySelector(".rtable")?.scrollLeft || 0;
  el.innerHTML = html();
  const tabla = el.querySelector(".rtable");
  if (tabla) tabla.scrollLeft = scroll;
  actualizarCasillaCabecera(el);
}

// ── Checklist · tabla con detalle (v0.7.0) ───────────────────
// Folio de registro: sólo el número (001); el folio del proyecto ya identifica el expediente.
const folioRegistro = (f, i) => { const m = /(\d+)$/.exec(String(f || "")); return (m ? m[1] : String(i + 1)).padStart(3, "0"); };
const idsReferenciaReq=x=>[...new Set([x.instanciaId,x.instanciaSolicitanteId,...(x.instanciasVinculadasIds||[])].filter(Boolean))];
const COLS_REQ = [
  { id: "folio", t: "Folio", v: (x, i) => folioRegistro(x.folio, i) },
  { id: "bandera", t: "Bandera", v: (x, i, bandera) => SEG_BANDERAS[bandera].nombre },
  { id: "etiqueta", t: "Requerimiento", v: x => x.etiqueta },
  { id: "instancia", t: "Responsable", v: x => insEtq(x.instanciaId) || "Sin instancia" },
  { id: "instanciasRef", t: "Instancias vinculadas", v: x => idsReferenciaReq(x).map(insEtq).filter(Boolean).join(", ") },
  { id: "consulta", t: "Consulta", v: x => x.restringirConsultaReq ? "Restringida" : "General" },
  { id: "categoria", t: "Cat.", v: x => x.categoria ? String(x.categoria) : "—", n: true },
  { id: "documento", t: "Tipo de acreditación", v: x => x.tipoDocumentoClave ? tipoDoc(x.tipoDocumentoClave) : "—" },
  { id: "compromiso", t: "Compromiso", v: x => fecha(x.fechaCompromiso), orden: x => fechaOrden(x.fechaCompromiso) },
  { id: "estado", t: "Estado", v: x => (ESTADOS[x.estado] || { t: x.estado }).t },
  { id: "semaforo", t: "Plazo", v: x => x.semaforo === "VENCIDO" ? "Vencido" : x.semaforo === "POR_VENCER" ? "Por vencer" : "En tiempo" },
  { id: "obs", t: "Obs.", v: x => String(x.observaciones || 0), n: true },
  { id: "actualiza", t: "Última actualización", v: x => fechaHora(x.ultimaActualizacion), orden: x => fechaOrden(x.ultimaActualizacion) }
];

function banderasReq(registros=anotacionesSeg()) {
  const banderas = new Map();
  for (const anotacion of registros) {
    if (!anotacion.referenciaId) continue;
    const bandera = banderaSeg(anotacion);
    if (bandera === "DIFICULTAD" || (bandera === "ATENCION" && !banderas.has(anotacion.referenciaId))) {
      banderas.set(anotacion.referenciaId, bandera);
    }
  }
  return banderas;
}

function reqFiltrados(items, banderas) {
  const q = norm(S.reqQ || "").trim();
  const f = S.reqF || {};
  return items.filter((x, i) => {
    if (S.filtroReq === "REVISAR" && x.estado !== "ENTREGADO") return false;
    if (S.filtroReq === "VENCIDOS" && x.semaforo !== "VENCIDO") return false;
    if (S.filtroReq === "ABIERTOS" && ["VALIDADO", "NO_APLICA"].includes(x.estado)) return false;
    if (f.estado && x.estado !== f.estado) return false;
    if (f.inst && !idsReferenciaReq(x).includes(f.inst)) return false;
    if (f.cat && String(x.categoria || "") !== f.cat) return false;
    if (f.venc && x.semaforo !== f.venc) return false;
    const bandera = banderas.get(x.id) || "NORMAL";
    if (f.bandera && bandera !== f.bandera) return false;
    if (q && !norm(COLS_REQ.map(c => c.v(x, i, bandera)).join(" ")).includes(q)) return false;
    return true;
  });
}
function datosTablaReq(items,registros=anotacionesSeg()) {
  const banderas = banderasReq(registros);
  const indices = new Map(items.map((x, i) => [x.id, i]));
  const cols = COLS_REQ.filter(c => S.reqCols.includes(c.id));
  const valor = (c, x) => c.v(x, indices.get(x.id), banderas.get(x.id) || "NORMAL");
  return { cols, valor, banderas, lista: filasTabla("req", reqFiltrados(items, banderas), cols, valor) };
}
const textoFiltroReq = () => {
  const f = S.reqF || {}, p = [];
  if (S.filtroReq !== "TODOS") p.push(FILTROS_RAPIDOS_REQ[S.filtroReq]);
  if (TABLAS.req.vista) p.push(VISTAS_SELECCION[TABLAS.req.vista]);
  if (S.reqQ) p.push(`Búsqueda: ${S.reqQ}`);
  if (f.estado) p.push(`Estado: ${ESTADOS[f.estado]?.t || f.estado}`);
  if (f.inst) p.push(`Instancia: ${insEtq(f.inst)}`);
  if (f.cat) p.push(`Categoría ${f.cat}`);
  if (f.venc) p.push(f.venc === "VENCIDO" ? "Vencidos" : "Por vencer");
  if (f.bandera) p.push(`Bandera: ${SEG_BANDERAS[f.bandera].nombre}`);
  return p.join(" · ");
};

function tablaReq() {
  const items = S.det.checklist;
  const { cols, valor, banderas, lista } = datosTablaReq(items);
  if (!lista.length) return `<div class="empty">Nada con este filtro.</div>`;
  const clasesCelda = (c, x) => [
    c.n ? "num" : "",
    c.id === "folio" ? "t-folio" : "",
    c.id === "etiqueta" ? "t-req" : "",
    ["compromiso", "actualiza", "folio", "bandera", "categoria", "obs"].includes(c.id) ? "t-nw" : "",
    c.id === "semaforo" && x.semaforo === "VENCIDO" ? "t-bad" : "",
    c.id === "semaforo" && x.semaforo === "POR_VENCER" ? "t-amber" : ""
  ].filter(Boolean).join(" ");
  const filas = lista.map((x, i) => {
    const bandera = banderas.get(x.id) || "NORMAL";
    return `<tr data-rq="${esc(x.id)}" class="${x.semaforo === "VENCIDO" ? "vencido" : ""}${S.reqSel === x.id ? " sel" : ""}">
    ${celdasSeleccion("req", x.id, i, x.etiqueta)}
    ${cols.map(c => c.id === "estado"
      ? `<td class="t-nw"><span class="chip ${(ESTADOS[x.estado] || {}).c || ""}">${esc(valor(c, x))}</span></td>`
      : `<td class="${clasesCelda(c, x)}">${c.id === "bandera"
        ? `<span class="seg-flag ${SEG_BANDERAS[bandera].clase}" role="img" aria-label="${esc(valor(c, x))}" title="${esc(valor(c, x))}">${iconoBandera}</span>` : esc(valor(c, x))}</td>`).join("")}
  </tr>`;
  }).join("");
  return `<div class="rtable"><table>${cabeceraTabla("req", cols)}<tbody>${filas}</tbody></table></div>
    <p class="rt-pie">${lista.length} de ${items.length} requerimientos · clic en una fila para ver el detalle y las acciones</p>`;
}
function pintarReqTabla() { repintarTabla("req", tablaReq); }

function botonesExportar(atributo) {
  const formatos = [
    { id: "xls", nombre: "Excel", color: "#1d7a46", marca: '<rect x="2" y="9" width="12" height="10" rx="1.5" fill="currentColor"/><path d="m5 12 5 4m0-4-5 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' },
    { id: "pdf", nombre: "PDF", color: "#c2413a", marca: '<rect x="1" y="9" width="15" height="8" rx="1.5" fill="currentColor"/><text x="8.5" y="14.9" font-size="5.7" font-family="Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">PDF</text>' }
  ];
  return formatos.map(({ id, nombre, color, marca }) => `<button type="button" class="rt-btn rt-exportar" ${atributo}="${id}"
    aria-label="Exportar a ${nombre}" title="Exportar a ${nombre}">
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" color="${color}">
      <path d="M6 2h8l5 5v15H6z" fill="#fff" stroke="currentColor" stroke-width="1.6"/>
      <path d="M14 2v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/>${marca}
    </svg></button>`).join("");
}

function vistaChecklist() {
  const items = S.det.checklist;
  const p = S.det.proyecto;
  const c = p.checklist || {};
  const pct = c.aplicables ? Math.round((c.validados / c.aplicables) * 100) : 0;
  const banner = editable() && c.aplicables && c.validados === c.aplicables ? `<div class="note-box ok">Checklist completo.</div>` : "";
  if (!items.length) return `${banner}<div class="empty">${esReferenciado(p)?"Sin requerimientos referenciados.":"Sin requerimientos en la parrilla."}</div>`;
  const f = S.reqF;
  const instancias = [...new Set(items.flatMap(idsReferenciaReq))];
  const cols = COLS_REQ.map(c => `<label class="check"><input type="checkbox" data-rcol="${c.id}" ${S.reqCols.includes(c.id) ? "checked" : ""}> ${esc(c.t)}</label>`).join("");
  const indicadores = S.indMin
    ? `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;margin-bottom:10px"><span class="sm"><b>${pct}%</b> <span class="muted">· ${c.validados} de ${c.aplicables} validados</span></span><div class="bar" style="flex:1;min-width:140px;margin:0"><span style="width:${pct}%"></span></div><button class="btn sm ghost" data-indmin="0">Mostrar gráfica</button></div>`
    : `<div style="display:flex;justify-content:flex-end;margin-bottom:4px"><button class="btn sm ghost" data-indmin="1">Ocultar gráfica</button></div>
    ${curvaHTML(items, p)}
    <div class="progress"><div class="row"><b>${pct}%</b><span class="muted sm">${c.validados} de ${c.aplicables} requerimientos aplicables validados</span></div><div class="bar"><span style="width:${pct}%"></span></div></div>`;
  return `${banner}
    ${indicadores}
    <div class="rt-bar">
      <div class="rt-busqueda-rapida"><label class="rt-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 14l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input type="search" id="reqQ" placeholder="Buscar folio, requerimiento o instancia" value="${esc(S.reqQ || "")}"></label>
        <select id="filtroReqRapido" class="rt-sel" aria-label="Filtro rápido de requerimientos">${Object.entries(FILTROS_RAPIDOS_REQ).map(([k, t]) =>
          `<option value="${k}" ${S.filtroReq === k ? "selected" : ""}>${t}</option>`).join("")}</select>
      </div>
      <div class="rt-filtros">
        ${filtroSeleccionHTML("req")}
        <select data-rf="estado" class="rt-sel" aria-label="Estado"><option value="">Todos los estados</option>${Object.entries(ESTADOS).map(([k, v]) => `<option value="${k}" ${f.estado === k ? "selected" : ""}>${esc(v.t)}</option>`).join("")}</select>
        <select data-rf="inst" class="rt-sel" aria-label="Instancia"><option value="">Todas las instancias</option>${instancias.map(id => `<option value="${esc(id)}" ${f.inst === id ? "selected" : ""}>${esc(insEtq(id))}</option>`).join("")}</select>
        <select data-rf="cat" class="rt-sel" aria-label="Categoría"><option value="">Todas las categorías</option>${[1, 2, 3].map(n => `<option value="${n}" ${f.cat === String(n) ? "selected" : ""}>Categoría ${n}</option>`).join("")}</select>
        ${filtroBanderaHTML("requerimientos", f.bandera)}
        <select data-rf="venc" class="rt-sel" aria-label="Plazo"><option value="">Cualquier plazo</option><option value="VENCIDO" ${f.venc === "VENCIDO" ? "selected" : ""}>Vencidos</option><option value="POR_VENCER" ${f.venc === "POR_VENCER" ? "selected" : ""}>Por vencer</option></select>
      </div>
      <div class="rt-acc">
        ${editable() ? `<button class="rt-btn" data-nuevoreq>Agregar requerimiento</button>` : ""}
        <button class="rt-btn" data-rcols>Columnas</button>
        ${botonesExportar("data-rexp")}
      </div>
    </div>
    <div class="rcols" id="rcols" hidden>${cols}</div>
    <div id="reqTabla">${tablaReq()}</div>`;
}

const AYUDA_NO_APLICA = "Úsalo si este requerimiento no se exige para el expediente. El renglón permanece en la parrilla y se excluye del cálculo de avance.";

function detalleReqHTML(x) {
  const e = ESTADOS[x.estado] || { t: x.estado, c: "" };
  const documentos = x.archivos || [];
  const trans = editable() ? (S.ctx.reglas?.transiciones?.[x.estado] || []) : [];
  const puedeSubir = x.puedeConsultarArchivos!==false && (editable() || esAdm()) && !["VALIDADO", "NO_APLICA"].includes(x.estado);
  const i = S.det.checklist.indexOf(x);
  const folio = folioRegistro(x.folio, i);
  const plazo = x.semaforo === "VENCIDO" ? "Vencido" : x.semaforo === "POR_VENCER" ? "Por vencer" : "En tiempo";
  const seg = anotacionesSeg().filter(s => s.referenciaId === x.id);
  const acciones = editable() ? `<div class="req-acc">
      ${trans.map(t => `<button class="btn sm ${ACCION[t]?.c || ""}" data-estado="${t}" data-req="${esc(x.id)}"${t === "NO_APLICA" ? ' aria-describedby="reqAyudaNoAplica"' : ""}>${esc(ACCION[t]?.t || t)}</button>`).join("")}
      <button class="btn sm ${x.esperaDocumento ? "" : "ghost"}" data-espera="${x.esperaDocumento ? "0" : "1"}" data-req="${esc(x.id)}">${x.esperaDocumento ? "Quitar espera de documento" : "Espera documento"}</button>
      <button class="btn sm ghost" data-editar="${esc(x.id)}">Editar</button>
      ${trans.includes("NO_APLICA") ? `<p id="reqAyudaNoAplica" class="req-accion-ayuda">${esc(AYUDA_NO_APLICA)}</p>` : ""}
    </div>` : (esAdm() ? "" : `<p class="muted sm">Vista de consulta.</p>`);
  const anotar = puedeAnotar() ? `<div class="req-nota">
      <textarea id="rqNota" rows="2" placeholder="Anotación sobre este requerimiento…"></textarea>
    ${camposAccionSeguimiento()}
    ${selectorInstanciasSeg("rqInstancias")}
      <div class="req-nota-pie">${consultaSegHTML("rqVis")}
      <button class="btn sm pri" data-regnota="${esc(x.id)}">Registrar</button></div>
    </div>` : "";
  const hist = seg.map(s => `<li><div class="row wrap req-seg-meta"><span class="muted xs">${fechaHora(s.fechaRegistro)} · ${esc(s.autorNombre)}${s.autorTipo === "CLIENTE" ? " (instancia)" : ""}${s.registradoEnNombreDe ? ` · en nombre de ${esc(s.registradoEnNombreDe)}` : ""}</span>${controlBandera(s)}</div><p>${esc(s.nota)}</p></li>`).join("");
  return `<header class="req-top">
      <span class="req-top-meta">${esc(folio)} · ${esc(insEtq(x.instanciaId) || "Sin instancia")}${x.categoria ? ` · Cat. ${x.categoria}` : ""}</span>
      <h3>${esc(x.etiqueta)}</h3>
      <span class="chip">${esc(e.t)}</span>
    </header>
    <div class="req-body">
    ${acciones}
    <div class="req-cols">
      <dl class="kv">
        <dt>Compromiso</dt><dd>${fecha(x.fechaCompromiso)} · ${esc(plazo)}</dd>
        <dt>Instancias involucradas</dt><dd>${esc(idsReferenciaReq(x).map(insEtq).filter(Boolean).join(", ")||"—")}</dd>
        <dt>Consulta</dt><dd>${x.restringirConsultaReq?"Restringida":"General"}</dd>
        ${x.esperaDocumento ? `<dt>Carga</dt><dd><span class="chip warn">Espera carga de documento</span></dd>` : ""}
        <dt>Tipo de acreditación</dt><dd>${esc(x.tipoDocumentoClave ? tipoDoc(x.tipoDocumentoClave) : "—")}</dd>
        <dt>Observaciones</dt><dd>${x.observaciones || 0}</dd>
        <dt>Última actualización</dt><dd>${x.ultimaActualizacion ? `${esc(fechaHora(x.ultimaActualizacion))}${x.ultimaActualizacionPorNombre ? ` · ${esc(x.ultimaActualizacionPorNombre)}` : ""}` : "—"}</dd>
        ${x.descripcion ? `<dt>Descripción</dt><dd>${esc(x.descripcion)}</dd>` : ""}
        ${x.especificaciones ? `<dt>Especificaciones del proyecto</dt><dd>${esc(x.especificaciones)}</dd>` : ""}
        ${x.estado === "NO_APLICA" && x.justificacionNoAplica ? `<dt>No aplica</dt><dd>${esc(x.justificacionNoAplica)}</dd>` : ""}
      </dl>
      <div class="req-doc">
        <div class="row wrap"><h4>Documentos del requerimiento${x.puedeConsultarArchivos===false?"": " ("+documentos.length+")"}</h4>${puedeSubir ? `<button class="btn sm pri" data-subir="${esc(x.id)}">Subir documento</button>` : ""}</div>
        ${documentos.length ? `<p class="muted xs">Algunos formatos requieren una aplicación compatible.</p>` : ""}
        ${documentos.length ? documentos.map(a => `<div class="file"><span class="ico">📄</span><div><b>${esc(a.nombre)}</b><span class="muted sm">${tamano(a.tamano)} · ${fecha(a.fechaCarga)}${a.cargadoPorNombre ? ` · ${esc(a.cargadoPorNombre)}` : ""}</span>${a.nombreOriginal && a.nombreOriginal !== a.nombre ? `<span class="muted xs">Original: ${esc(a.nombreOriginal)}</span>` : ""}</div><div class="row wrap"><button class="btn sm" data-ver="${esc(a.id)}">Visualizar</button><button class="btn sm" data-descargar="${esc(a.id)}">Descargar</button></div></div>`).join("") : `<p class="muted sm">${x.puedeConsultarArchivos===false?"La consulta de archivos se reserva a la instancia responsable.":"Sin documentos cargados."}</p>`}
      </div>
    </div>
    <div class="req-seg">
      <h4>Seguimiento del requerimiento</h4>
      ${anotar}
      <ul class="pro-hist">${hist || `<li class="muted sm">Sin anotaciones todavía.</li>`}</ul>
    </div>
    </div>`;
}
const TIPO_INS_CAT = { 1: "que otorga", 2: "intermedia", 3: "gestora" };
function etiquetaVisible(prqId) {
  const x = prqId ? reqPorId(prqId) : null;
  const i = x ? ins(x.instanciaId) : null;
  const c = Number(i?.categoria);
  return TIPO_INS_CAT[c] ? `Visible para la instancia ${TIPO_INS_CAT[c]} (Cat. ${c})` : "Visible para la instancia";
}
function dlgDetalleReq(id) {
  const x = reqPorId(id);
  if (!x) return;
  S.reqSel = id;
  pintarReqTabla();
  $("#dlg").classList.add("req");
  dialogo(detalleReqHTML(x), null, { sinPie: true });
}
async function anotarReq(id) {
  const nota = ($("#rqNota")?.value || "").trim();
  if (!nota) { aviso("Escribe la anotación.", "bad"); return; }
  const accion = datosAccionSeguimiento($(".req-nota"));
  if (!accion) return;
  const r = await tarea(() => api("ANOTAR", { vista: S.modo, proyectoId: S.det.proyecto.id, prqId: id, nota, ...accion, instanciasIds: leerInstanciasSeg("rqInstancias"), ...datosConsultaSeg("rqVis") }));
  if (!r) return;
  aviso(r.mensaje || "Anotación registrada.");
  await abrirProyecto(S.det.proyecto.id, { silencioso: true });
  dlgDetalleReq(id);
}

async function exportarProyectos(tipo, boton) {
  if (configuracionPro.modo === "hitos") return exportarHitosApp(tipo, boton);
  if (boton?.disabled) return;
  const seleccion = proyectosExportables(proyectosVisibles());
  const vistaExportacion=S.modo, contextoExportacion=claveConsultaSeg();
  const vigentes=await tarea(()=>api("PROYECTOS",{vista:vistaExportacion}));
  if(!vigentes||vistaExportacion!==S.modo||contextoExportacion!==claveConsultaSeg())return;
  const porId=new Map((vigentes.proyectos||[]).map(p=>[p.id,p]));
  const proyectos=seleccion.map(p=>porId.get(p.id)).filter(Boolean);
  if (!proyectos.length) { aviso("No hay proyectos para exportar.", "bad"); return; }
  const vista = MODOS[S.modo]?.lista || S.modo;
  const autor = usr().nombreVisible || usr().nombre || "";
  const entidad = S.ctx?.eo?.nombre || S.ctx?.enteOperador?.nombre || "";
  const columnas = columnasPro();
  const matriz = { headers: ["No.", ...columnas.map(c => c.t)], rows: proyectos.map((p, i) => [i + 1, ...columnas.map(c => valorPro(c, p))]) };
  const alcance = [`${proyectos.length} proyectos`, esInicio() ? `Ámbito: ${etiquetaAmbitoInicio(ambitoInicio)}` : S.estatus !== "TODOS" && (ESTATUS[S.estatus] || "Sin asignar"),
    S.tipo && (tipoPry(S.tipo) || S.tipo), S.q.trim() && `Búsqueda: ${S.q.trim()}`,
    { entregados: "Por revisar", vencidos: "Vencidos", porVencer: "Por vencer" }[S.resumen],
    TABLAS.pro.vista ? VISTAS_SELECCION[TABLAS.pro.vista] : TABLAS.pro.ids.size ? "Renglones seleccionados" : ""
  ].filter(Boolean).join(" · ");
  if (boton) boton.disabled = true;
  try { await generarReporteProyectos(tipo, matriz, { base: `Proyectos_GESTION_${hoyYmd()}`, entidad, autor, vista, alcance, cargarPdf: cargarJsPdfApp, descargar: descargarArchivo }); }
  catch(error) { aviso(error.message || "No fue posible generar el reporte de proyectos.", "bad"); }
  finally { if (boton?.isConnected) boton.disabled = false; }
}

// ── Exportar requerimientos (Excel y PDF) ────────────────────
function descargarArchivo(blob, nombre) {
  const u = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = u; a.download = nombre; const contenedor = document.querySelector('dialog[open] #dlgBody') || document.body; contenedor.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 2000);
}
const hoyYmd = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`; };
async function detalleAutorizadoExportacion(){
  const proyectoId=S.det?.proyecto?.id, vista=S.modo, ruta=location.hash;
  if(!proyectoId)return null;
  const det=await tarea(()=>api("PROYECTO",{proyectoId,vista}));
  return det&&ruta===location.hash&&vista===S.modo&&S.det?.proyecto?.id===proyectoId?det:null;
}
function matrizReq(det=S.det) {
  const { cols, valor, lista } = datosTablaReq(det.checklist,(det.seguimiento||[]).filter(esAnotacionSeg));
  return { cols, headers: ["No.", ...cols.map(c => c.t)], rows: lista.map((x, i) =>
    [String(i + 1), ...cols.map(c => String(valor(c, x)))]) };
}
async function cargarJsPdfApp() {
  if (window.jspdf?.jsPDF?.API?.autoTable) return window.jspdf.jsPDF;
  const js = src => new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => mal(new Error("No fue posible cargar el generador PDF.")); document.head.appendChild(s); });
  if (!window.jspdf?.jsPDF) await js("https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js");
  await js("https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js");
  return window.jspdf.jsPDF;
}
async function exportarReq(tipo) {
  const det = await detalleAutorizadoExportacion(); if(!det)return;
  const m = matrizReq(det);
  if (!m.rows.length) { aviso("No hay requerimientos para exportar.", "bad"); return; }
  const p = S.det.proyecto;
  const titulo = `Requerimientos · ${p.folio} · ${p.nombre}`;
  const filtros = textoFiltroReq();
  const base = `Requerimientos_${p.folio}_${hoyYmd()}`;
  if (tipo === "xls") {
    try { await generarExcelTabla(m, { nombre: base, hoja: "Requerimientos", titulo, autor: usr().nombreVisible || usr().nombre || "", filtros, descargar: descargarArchivo }); }
    catch(error) { aviso(error.message || "No fue posible generar el archivo Excel.", "bad"); }
    return;
  }
  try {
    const JsPDF = await cargarJsPdfApp();
    const doc = new JsPDF({ orientation: "landscape", unit: "mm", format: "letter" });
    const W = doc.internal.pageSize.getWidth();
    doc.setTextColor(21, 37, 61); doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.text(titulo, 14, 15);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100);
    doc.text(`Generado por ${usr().nombreVisible || usr().nombre || ""} · ${new Date().toLocaleString("es-MX")}`, 14, 21);
    if (filtros) doc.text(filtros, 14, 25);
    doc.autoTable({
      head: [m.headers], body: m.rows, startY: filtros ? 29 : 25, margin: { left: 14, right: 14 }, theme: "grid",
      styles: { fontSize: 7.5, cellPadding: 1.6, overflow: "linebreak", lineColor: [226, 232, 240] },
      headStyles: { fillColor: [21, 37, 61], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [247, 249, 252] },
      didDrawPage: () => { doc.setFontSize(7); doc.setTextColor(150); doc.text(`SCaD Gestión · Página ${doc.internal.getNumberOfPages()}`, W - 14, doc.internal.pageSize.getHeight() - 7, { align: "right" }); }
    });
    doc.save(`${base}.pdf`);
  } catch (e) { aviso(e.message || "No fue posible generar el PDF.", "bad"); }
}

const MOVIMIENTOS_PROYECTO = {
  PROYECTO_ESTATUS: "Estatus del proyecto actualizado",
  HITO_ALTA: "Hito agregado",
  HITO_EDICION: "Hito editado",
  HITO_BAJA: "Hito retirado",
  HITO_ORDEN: "Hitos reordenados",
  HITO_PERMISO: "Permiso de hitos actualizado",
  CAMBIO_ESTADO: "Cambio de estado",
  ACTIVIDAD_CUMPLIDA: "Actividad cumplida",
  RESULTADO_OTORGANTE: "Resultado de instancia actualizado"
};
const tituloMovimiento = s => s.tipo === "HITO_MARCA"
  ? (s.estadoNuevo === "CUMPLIDO" ? "Hito marcado como cumplido" : "Hito desmarcado")
  : (MOVIMIENTOS_PROYECTO[s.tipo] || "Actualización registrada");

// Algunos movimientos anteriores se guardaron con el mismo tipo que las notas libres.
function esAnotacionSeg(s) {
  const nota = s.nota || "";
  if (s.tipo === "ACTIVIDAD_CUMPLIDA") return !!nota && nota !== `Actividad cumplida: ${s.actividadEtiqueta}.`;
  if (s.tipo !== "ANOTACION") return false;
  if (s.referenciaEtiqueta && nota.startsWith(`${s.referenciaEtiqueta}: se actualizó `)) return false;
  return !/^(?:Valor del proyecto: .* → |Fecha compromiso del expediente: .* → |Instancias otorgantes: (?:se agrega |se retira |aportación de )|Responsable reasignado de .* a |Requerimiento quitado de la parrilla: |Requerimiento extraordinario agregado por el responsable: |Actividad convertida en requerida: )/.test(nota);
}
const anotacionesSeg = () => (S.det.seguimiento || []).filter(esAnotacionSeg);
const autorSeg = s => [
  (s.autorNombre || "—") + (s.autorTipo === "CLIENTE" ? " (instancia)" : ""),
  s.registradoEnNombreDe && `en nombre de ${s.registradoEnNombreDe}`
].filter(Boolean).join(" · ");

const SEG_BANDERAS = {
  NORMAL: { nombre: "Normal", clase: "normal" },
  ATENCION: { nombre: "Atención", clase: "atencion" },
  DIFICULTAD: { nombre: "Dificultad", clase: "dificultad" }
};
const banderaSeg = s => Object.hasOwn(SEG_BANDERAS, s.bandera) ? s.bandera : (s.relevante ? "DIFICULTAD" : "NORMAL");
const iconoBandera = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 3v18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 4h12l-2.5 4L17 12H5z" fill="currentColor"/></svg>';
const idsInstanciasSeg = s => Array.isArray(s.instanciasIds) ? s.instanciasIds : [];
const instanciasSeg = s => idsInstanciasSeg(s).map(insEtq).filter(Boolean).join(", ");
const leerInstanciasSeg = id => Array.from(document.querySelectorAll(`#${id} input[data-seg-inst]:checked`), c => c.value);

function selectorInstanciasSeg(id,seleccion=[]) {
  const opciones = instanciasActivas();
  if (!opciones.length) return "";
  const directa = id === "rqInstancias";
  const buscar = `<label class="f">${directa ? "Instancias" : ""}<input type="search" data-seg-inst-buscar aria-label="Filtrar instancias" placeholder="Filtrar…" autocomplete="off"${directa ? ` aria-expanded="false" aria-controls="${id}Opciones"` : ""}></label>`;
  return `<div class="seg-instancias" id="${id}"${directa ? " data-seg-inst-directo" : ""}>
    ${directa ? buscar : '<details><summary>Instancias</summary>'}
    <p class="muted xs">Las instancias referenciadas tendrán acceso a este registro, no al proyecto completo.</p>
    <ul class="seg-instancias-vinculadas" data-seg-inst-vinculadas aria-label="Instancias vinculadas" ${seleccion.length?"":"hidden"}>${seleccion.map(i=>`<li><span>${esc(insEtq(i)||i)}</span><button type="button" data-seg-inst-quitar="${esc(i)}" aria-label="Quitar instancia">×</button></li>`).join("")}</ul>
    <div class="seg-instancias-opciones" id="${id}Opciones"${directa ? " hidden" : ""}>
      ${directa ? "" : buscar}
      <div class="seg-instancias-lista">${opciones.map(i => `<label class="check" data-seg-inst-opcion>
        <input type="checkbox" data-seg-inst value="${esc(i.id)}" ${seleccion.includes(i.id)?"checked":""}> ${esc(etiquetaIns(i))}
      </label>`).join("")}</div>
      <p class="muted sm" data-seg-inst-vacio hidden>Sin coincidencias.</p>
    </div>
    ${directa ? "" : "</details>"}
  </div>`;
}

function desplegarInstancias(selector, abierto) {
  if (!selector?.hasAttribute("data-seg-inst-directo")) return;
  selector.querySelector(".seg-instancias-opciones").hidden = !abierto;
  selector.querySelector("[data-seg-inst-buscar]").setAttribute("aria-expanded", String(abierto));
}

document.addEventListener("focusin", e => {
  if (e.target.matches("[data-seg-inst-directo] [data-seg-inst-buscar]")) desplegarInstancias(e.target.closest(".seg-instancias"), true);
});
document.addEventListener("click", e => {
  document.querySelectorAll("[data-seg-inst-directo]").forEach(selector => {
    if (!selector.contains(e.target)) desplegarInstancias(selector, false);
  });
});
document.addEventListener("keydown", e => {
  const selector = e.target.closest?.("[data-seg-inst-directo]");
  if (e.key === "Escape" && selector && !selector.querySelector(".seg-instancias-opciones").hidden) {
    e.preventDefault();
    selector.querySelector("[data-seg-inst-buscar]").focus();
    desplegarInstancias(selector, false);
  }
});

function actualizarInstanciasVinculadas(selector) {
  const lista = selector.querySelector("[data-seg-inst-vinculadas]");
  const ids = leerInstanciasSeg(selector.id);
  lista.innerHTML = ids.map(id => {
    const nombre = esc(insEtq(id) || id);
    return `<li><span>${nombre}</span><button type="button" data-seg-inst-quitar="${esc(id)}" aria-label="Quitar ${nombre} del seguimiento">×</button></li>`;
  }).join("");
  lista.hidden = !ids.length;
}

document.addEventListener("click", e => {
  const boton = e.target.closest("[data-seg-inst-quitar]");
  if (!boton) return;
  const selector = boton.closest(".seg-instancias");
  const botones = [...selector.querySelectorAll("[data-seg-inst-quitar]")];
  const indice = botones.indexOf(boton);
  const casilla = [...selector.querySelectorAll("[data-seg-inst]:checked")]
    .find(opcion => opcion.value === boton.dataset.segInstQuitar);
  if (!casilla) return;
  casilla.checked = false;
  casilla.dispatchEvent(new Event("change", { bubbles: true }));
  const restantes = selector.querySelectorAll("[data-seg-inst-quitar]");
  (restantes[indice] || restantes[indice - 1] || selector.querySelector("[data-seg-inst-buscar]")).focus();
});

document.addEventListener("input", e => {
  if (!e.target.matches("[data-seg-inst-buscar]")) return;
  const selector = e.target.closest(".seg-instancias");
  desplegarInstancias(selector, true);
  const consulta = norm(e.target.value).trim();
  let hayCoincidencias = false;
  for (const opcion of selector.querySelectorAll("[data-seg-inst-opcion]")) {
    opcion.hidden = !norm(opcion.textContent.trim()).includes(consulta);
    hayCoincidencias ||= !opcion.hidden;
  }
  selector.querySelector("[data-seg-inst-vacio]").hidden = hayCoincidencias;
});

document.addEventListener("change", e => {
  if (!e.target.matches("[data-seg-inst]")) return;
  const selector = e.target.closest(".seg-instancias");
  actualizarInstanciasVinculadas(selector);
  const buscador = selector.querySelector("[data-seg-inst-buscar]");
  if (e.target.checked && buscador.value) {
    buscador.value = "";
    buscador.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

function consultaNueva(){return S.det?.modeloConsultaSeg===2 || /^GESTION_CORE_v0\.(?:1[2-9]|[2-9][0-9])\./.test(S.ctx?.version||"");}
function consultaSegHTML(id,restringida=false){
  const etiqueta=["reqRestringir","newReqRestringir"].includes(id)?"Restringir consulta a responsable, solicitante e instancias adicionales":"Restringir consulta a las instancias seleccionadas";
  return `<label class="check seg-consulta"><input type="checkbox" id="${id}" ${restringida?"checked":""}> ${etiqueta}</label>`;
}
function datosConsultaSeg(id){
  // La app no degrada silenciosamente a la política anterior.
  if(!consultaNueva())throw new Error("Actualiza el backend de GESTIÓN antes de guardar con el nuevo modelo.");
  return {restringirConsulta:document.getElementById(id)?.checked===true};
}
const etiquetaConsultaSeg=s=>s.visibilidadSeg==="GENERAL"?"General":s.visibilidadSeg==="RESTRINGIDA"?"Restringida":"Anterior · pendiente de revisión";
const iconoHilo='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="6" cy="5" r="2.4"/><circle cx="18" cy="12" r="2.4"/><circle cx="6" cy="19" r="2.4"/><path d="M6 7.5v9M8 17c4 0 5-5 7.5-5"/></svg>';
function controlHilo(s){return s.tieneHilo?`<button type="button" class="btn sm seg-link-hilo" data-seg-hilo="${esc(s.id)}" title="Ver hilo" aria-label="Ver hilo">${iconoHilo}</button>`:"";}
function camposAccionSeguimiento() {
  return `<div data-seg-accion>
    <label class="check"><input type="checkbox" data-seg-requiere> Acción requerida</label>
    <div data-seg-plazo hidden>
      <label class="check"><input type="checkbox" data-seg-fijar> Fijar plazo</label>
      <div data-seg-fecha hidden><label class="f">Fecha compromiso<input type="date" data-seg-compromiso></label></div>
    </div>
  </div>`;
}

function datosAccionSeguimiento(contenedor) {
  if(!consultaNueva()){aviso("Actualiza el backend de GESTIÓN antes de registrar seguimientos.","bad");return null;}
  const requiereCumplimiento = contenedor.querySelector("[data-seg-requiere]").checked;
  const fijar = requiereCumplimiento && contenedor.querySelector("[data-seg-fijar]").checked;
  const input = contenedor.querySelector("[data-seg-compromiso]");
  if (fijar && (!input.checkValidity() || !input.value)) {
    aviso("Indica la fecha compromiso de la acción.", "bad");
    input.focus();
    return null;
  }
  return { requiereCumplimiento, fechaCompromisoSeguimiento: fijar ? input.value : "" };
}

function estadoSeguimiento(s) {
  if (s.tipo === "ACTIVIDAD_CUMPLIDA" || s.fechaCumplimiento) return "Cumplido";
  if (s.requiereCumplimiento !== true) return "—";
  const plazo = s.fechaCompromisoSeguimiento;
  if (!plazo) return "Pendiente · sin fecha";
  const hoy = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  if (plazo < hoy) return "Vencido · " + plazo;
  if (plazo === hoy) return "Vence hoy · " + plazo;
  return "Pendiente · " + plazo;
}

const SEG_COLS = [
  { id: "bandera", t: "Bandera", v: s => SEG_BANDERAS[banderaSeg(s)].nombre },
  { id: "fecha", t: "Fecha", v: s => fechaHora(s.fechaRegistro), orden: s => fechaOrden(s.fechaRegistro) },
  { id: "autor", t: "Autor", v: autorSeg },
  { id: "ref", t: "Referencia", v: s => s.referenciaEtiqueta || "Proyecto en general" },
  { id: "actividad", t: "Actividad", v: s => s.actividadEtiqueta || "" },
  { id: "instancias", t: "Instancias", v: instanciasSeg },
  { id: "visible", t: "Consulta", v: etiquetaConsultaSeg },
  { id: "hilo", t: "Hilo", v: s => s.tieneHilo ? "Sí" : "" },
  { id: "estado", t: "Estatus", v: estadoSeguimiento },
  { id: "nota", t: "Anotación", v: s => s.nota || "" }
];
function datosTablaSeg(registros) {
  const cols = SEG_COLS.filter(c => S.segCols.includes(c.id));
  return { cols, lista: filasTabla("seg", segFiltrados(registros), cols, (c, s) => c.v(s)) };
}
function segFiltrados(lista) {
  const q = norm(S.segQ || "").trim();
  return lista.filter(s => (!S.segInst || idsInstanciasSeg(s).includes(S.segInst)) && (!S.segBandera || banderaSeg(s) === S.segBandera)
    && (!q || norm([...SEG_COLS.map(c => c.v(s)), ...idsInstanciasSeg(s).map(id => ins(id)?.nombre)].join(" ")).includes(q)));
}
const puedeCambiarBandera = registro => registro.puedeActualizar === true;

function controlBandera(registro, { soloIcono = false } = {}) {
  const { nombre, clase } = SEG_BANDERAS[banderaSeg(registro)];
  const icono = `<span class="seg-flag-icon" aria-hidden="true">${iconoBandera}</span>`;
  const contenido = soloIcono ? icono : `${icono}<span>${nombre}</span>`;
  const titulo = soloIcono ? ` title="${nombre}"` : "";
  return puedeCambiarBandera(registro)
    ? `<button type="button" class="seg-flag ${clase}" data-segrel="${esc(registro.id)}"${titulo}
        aria-haspopup="dialog" aria-label="Cambiar bandera: ${nombre}">${contenido}</button>`
    : `<span class="seg-flag ${clase}"${soloIcono ? ` role="img" aria-label="${nombre}"${titulo}` : ""}>${contenido}</span>`;
}
function tablaSeg() {
  const h = anotacionesSeg();
  if (!h.length) return `<div class="empty">Sin anotaciones.</div>`;
  const { cols, lista } = datosTablaSeg(h);
  if (!lista.length) return `<div class="empty">Ninguna anotación coincide con los filtros.</div>`;
  const filas = lista.map((s, i) => `<tr data-segdetalle="${esc(s.id)}" tabindex="0" aria-description="Abre el detalle de esta anotación">${celdasSeleccion("seg", s.id, i, `anotación ${i + 1}`)}
    ${cols.map(c => `<td class="${c.id === "fecha" ? "t-nw" : ""}${c.id === "nota" ? " t-req" : ""}">${c.id === "bandera" ? controlBandera(s, { soloIcono: true })
      : c.id === "hilo" ? controlHilo(s) : c.id === "nota" ? `<span class="seg-resumen">${esc(c.v(s))}</span>` : esc(c.v(s))}</td>`).join("")}
    </tr>`).join("");
  return `<div class="rtable"><table>${cabeceraTabla("seg", cols)}<tbody>${filas}</tbody></table></div>
    <p class="rt-pie">${lista.length} de ${h.length} anotaciones</p>`;
}
function pintarSegTabla() { repintarTabla("seg", tablaSeg); }
function etiquetaFiltroBandera(clave) {
  const bandera = SEG_BANDERAS[clave];
  return bandera
    ? `<span class="seg-flag ${bandera.clase}">${iconoBandera}<span>${bandera.nombre}</span></span>`
    : `<span class="seg-flag normal">Todas las banderas</span>`;
}

function filtroBanderaHTML(ambito, seleccionada) {
  return `<details class="seg-filtro" data-filtro-bandera="${ambito}">
    <summary><span class="seg-filtro-valor">${etiquetaFiltroBandera(seleccionada)}</span></summary>
    <div class="seg-filtro-opciones" role="group" aria-label="Filtrar por bandera">
      ${["", ...Object.keys(SEG_BANDERAS)].map(clave => `<button type="button" data-seg-filtro="${clave}"
        aria-pressed="${seleccionada === clave}">${etiquetaFiltroBandera(clave)}</button>`).join("")}
    </div>
  </details>`;
}

function barraSeg() {
  const cols = SEG_COLS.map(c => `<label class="check"><input type="checkbox" data-scol="${c.id}" ${S.segCols.includes(c.id) ? "checked" : ""}> ${esc(c.t)}</label>`).join("");
  return `<div class="rt-bar">
      <label class="rt-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 14l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><input type="search" id="segQ" placeholder="Buscar en el seguimiento" value="${esc(S.segQ || "")}"><button type="button" data-segx aria-label="Limpiar búsqueda" title="Limpiar" ${S.segQ ? "" : "hidden"} style="flex:0 0 auto;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:#eef2f7;color:#5b6b80;font-size:15px;line-height:22px;cursor:pointer">×</button></label>
      ${filtroBanderaHTML("seguimiento", S.segBandera)}
      <select class="rt-sel" id="segInstFiltro" aria-label="Instancia vinculada"><option value="">Todas las instancias</option>${[...new Set(anotacionesSeg().flatMap(idsInstanciasSeg))].map(id=>`<option value="${esc(id)}" ${id===S.segInst?"selected":""}>${esc(insEtq(id)||id)}</option>`).join("")}</select>
      ${filtroSeleccionHTML("seg")}
      <div class="rt-acc">
        <button class="rt-btn" data-scols>Columnas</button>
        ${botonesExportar("data-sexp")}
      </div>
    </div>
    <div class="rcols" id="scols" hidden>${cols}</div>`;
}
function matrizSeg(det=S.det) {
  const { cols, lista } = datosTablaSeg((det.seguimiento||[]).filter(esAnotacionSeg));
  return { cols, headers: ["No.", ...cols.map(c => c.t)], rows: lista.map((s, i) => [String(i + 1), ...cols.map(c => String(c.v(s)))]) };
}
async function exportarSeg(tipo) {
  const det = await detalleAutorizadoExportacion(); if(!det)return;
  const m = matrizSeg(det);
  if (!m.rows.length) { aviso("No hay anotaciones para exportar.", "bad"); return; }
  const p = S.det.proyecto;
  const titulo = `Seguimiento · ${p.folio} · ${p.nombre}`;
  const filtros = [S.segQ && `Búsqueda: ${S.segQ}`,
    S.segBandera && `Bandera: ${SEG_BANDERAS[S.segBandera].nombre}`, S.segInst && `Instancia: ${insEtq(S.segInst)}`,
    TABLAS.seg.vista && VISTAS_SELECCION[TABLAS.seg.vista]].filter(Boolean).join(" · ");
  const base = `Seguimiento_${p.folio}_${hoyYmd()}`;
  if (tipo === "xls") {
    try { await generarExcelTabla(m, { nombre: base, hoja: "Seguimiento", titulo, autor: usr().nombreVisible || usr().nombre || "", filtros, descargar: descargarArchivo }); }
    catch(error) { aviso(error.message || "No fue posible generar el archivo Excel.", "bad"); }
    return;
  }
  try {
    const JsPDF = await cargarJsPdfApp();
    const doc = new JsPDF({ orientation: "landscape", unit: "mm", format: "letter" });
    const W = doc.internal.pageSize.getWidth();
    doc.setTextColor(21, 37, 61); doc.setFont("helvetica", "bold"); doc.setFontSize(13); doc.text(titulo, 14, 15);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100);
    doc.text(`Generado por ${usr().nombreVisible || usr().nombre || ""} · ${new Date().toLocaleString("es-MX")}`, 14, 21);
    if (filtros) doc.text(filtros, 14, 25);
    doc.autoTable({
      head: [m.headers], body: m.rows, startY: filtros ? 29 : 25, margin: { left: 14, right: 14 }, theme: "grid",
      styles: { fontSize: 7.5, cellPadding: 1.6, overflow: "linebreak", lineColor: [226, 232, 240] },
      headStyles: { fillColor: [21, 37, 61], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [247, 249, 252] },
      columnStyles: { 0: { halign: "center", cellWidth: 12, textColor: [150, 160, 175] } },
      didDrawPage: () => { doc.setFontSize(7); doc.setTextColor(150); doc.text(`SCaD Gestión · Página ${doc.internal.getNumberOfPages()}`, W - 14, doc.internal.pageSize.getHeight() - 7, { align: "right" }); }
    });
    doc.save(`${base}.pdf`);
  } catch (e) { aviso(e.message || "No fue posible generar el PDF.", "bad"); }
}

function filasReporteSeguimientos(detalle, resumen) {
  const p = esReferenciado(detalle.proyecto)?detalle.proyecto:{ ...resumen, ...detalle.proyecto };
  const responsableNombre = responsable(p);
  return detalle.seguimiento.filter(esAnotacionSeg).map(s => {
    const bandera = banderaSeg(s);
    return {
      id: JSON.stringify([p.id, s.id]),
      ...fechaSeguimiento(s.fechaRegistro),
      cumplimiento: estadoSeguimiento(s),
      prioridades: prioridadesSeguimiento(s),
      segId:s.id,tieneHilo:s.tieneHilo===true,hilo:s.tieneHilo?"Sí":"",
      proyectoId: p.id, proyecto: [p.folio, p.nombre,esReferenciado(p)?"Referenciado":""].filter(Boolean).join(" · "),
      estatusId: claveEstatus(p), estatus: etiquetaEstatus(p),
      banderaId: bandera, bandera: SEG_BANDERAS[bandera].nombre,
      instancias: [...new Set(idsInstanciasSeg(s))].map(id => ({ id, nombre: ins(id)?.nombre || insEtq(id) || "Instancia vinculada" })),
      responsableId: responsableReporteId(p),
      responsable: responsableNombre || "Sin asignar",
      autor: autorSeg(s),
      referencia: [s.referenciaEtiqueta, s.actividadEtiqueta].filter(Boolean).join(" · ") || "Proyecto en general",
      nota: s.nota || ""
    };
  });
}

function conectarFiltroSeguimientos(desplegable) {
  const select = desplegable.querySelector("select");
  const resumen = desplegable.querySelector("summary");
  const valor = resumen.querySelector("span");
  const buscar = desplegable.querySelector("input");
  const lista = desplegable.querySelector(".reporte-seg-opciones");
  const vacio = desplegable.querySelector("[role=status]");
  const limpiar = desplegable.querySelector("[data-restablecer-filtro]");

  function opcionMultiple(opcion) {
    const renglon = document.createElement("label");
    renglon.className = "reporte-seg-opcion-multiple";
    const casilla = document.createElement("input");
    casilla.type = "checkbox";
    casilla.value = opcion.value;
    casilla.checked = opcion.selected;
    const texto = document.createElement("span");
    const codigo = document.createElement("strong");
    codigo.textContent = opcion.dataset.codigo || opcion.text;
    const nombre = document.createElement("small");
    nombre.textContent = opcion.dataset.nombre || "";
    texto.append(codigo);
    if (nombre.textContent) texto.append(nombre);
    renglon.append(casilla, texto);
    return renglon;
  }

  function mostrarOpciones() {
    const q = norm(buscar.value).trim();
    const opciones = [...select.options].filter(opcion => norm(opcion.text).includes(q));
    lista.replaceChildren(...opciones.map(opcion => {
      if (select.multiple) return opcionMultiple(opcion);
      const boton = document.createElement("button");
      boton.type = "button";
      boton.value = opcion.value;
      boton.textContent = opcion.text;
      boton.setAttribute("aria-pressed", String(opcion.value === select.value));
      return boton;
    }));
    vacio.hidden = opciones.length > 0;
  }

  function actualizarResumen() {
    const cantidad = select.selectedOptions.length;
    const primero = select.selectedOptions[0];
    valor.textContent = cantidad > 1 ? `${cantidad} ${select.dataset.plural}`
      : primero?.dataset.codigo || primero?.text || select.dataset.opcionTodos;
    if (limpiar) limpiar.disabled = cantidad === 0;
  }

  function sincronizar() {
    actualizarResumen();
    if (desplegable.open) mostrarOpciones();
  }

  const notificar = () => select.dispatchEvent(new Event("change", { bubbles: true }));
  if (select.multiple) {
    lista.addEventListener("change", ({ target }) => {
      const opcion = [...select.options].find(o => o.value === target.value);
      if (!opcion) return;
      opcion.selected = target.checked;
      actualizarResumen();
      notificar();
    });
    limpiar.addEventListener("click", () => {
      select.selectedIndex = -1;
      buscar.focus();
      sincronizar();
      notificar();
    });
  }

  function cerrar() {
    desplegable.open = false;
    resumen.focus();
  }

  desplegable.addEventListener("toggle", () => {
    if (!desplegable.open) return;
    buscar.value = "";
    mostrarOpciones();
    buscar.focus();
  });
  desplegable.addEventListener("focusout", ({ relatedTarget }) => {
    if (relatedTarget && !desplegable.contains(relatedTarget)) desplegable.open = false;
  });
  desplegable.addEventListener("keydown", e => {
    if (!desplegable.open) return;
    if (e.key === "Escape") {
      e.preventDefault();
      cerrar();
    }
    if (e.target === buscar && (e.key === "ArrowDown" || e.key === "Enter")) {
      e.preventDefault();
      const primero = lista.querySelector("button, input");
      if (e.key === "Enter") primero?.click();
      else primero?.focus();
    }
  });
  buscar.addEventListener("input", mostrarOpciones);
  desplegable.querySelector("[data-seg-limpiar-opciones]")?.addEventListener("click", () => {
    buscar.value = "";
    mostrarOpciones();
    buscar.focus();
  });
  lista.addEventListener("click", e => {
    const opcion = e.target.closest("button");
    if (!opcion) return;
    select.value = opcion.value;
    cerrar();
    sincronizar();
    notificar();
  });
  return sincronizar;
}

const responsableReporteId = p => p.responsableUsrId || p.responsableId || p.responsable?.id || "sin-asignar";
const FILAS_PAGINA_SEGUIMIENTO = 50;

// Consulta en memoria, aislada por sesión, organización y modo de vista.
let REP_SEG = null;
const claveConsultaSeg = () => JSON.stringify([claveReporteHitos(), usr().usrId || "", rolApp(), [...(usr().roles || [])].sort()]);
const ordenConsultaSeg = (a,b) => b.instante - a.instante || b.dia.localeCompare(a.dia) || a.proyecto.localeCompare(b.proyecto, "es", { numeric: true });
function actualizarFilasConsultaSeg(proyectoId, filas) {
  const cache = REP_SEG;
  if (!cache?.aplicados || cache.clave !== claveConsultaSeg() || !hasToken()) return;
  const { q, ...f } = cache.aplicados;
  const nuevas = filtrarSeguimientos(filas, f);
  cache.registros = [...cache.registros.filter(r => r.proyectoId !== proyectoId), ...nuevas].sort(ordenConsultaSeg);
}
async function actualizarProyectoEnReporteSeg(proyectoId) {
  const cache = REP_SEG, clave = claveConsultaSeg();
  if (!cache?.aplicados || cache.clave !== clave || !hasToken()) return;
  const f = cache.aplicados;
  if (f.proyectos?.length && !f.proyectos.includes(proyectoId)) return;
  const vigente = () => REP_SEG === cache && hasToken() && clave === claveConsultaSeg();
  try {
    const filas = await consultarSeguimientos({ consultar: api, vista: S.modo, vigente, preparar: filasReporteSeguimientos, filtros: { ...f, proyectos: [proyectoId] } });
    if (vigente()) actualizarFilasConsultaSeg(proyectoId, filas);
  } catch (error) {
    if (vigente()) {
      cache.registros = cache.registros.filter(r => r.proyectoId !== proyectoId);
      cache.aviso = "No se pudo actualizar un proyecto del reporte. Pulsa Actualizar para verificar los resultados.";
    }
  }
}
function pintarReporteSeguimientos({ destino = $("#view"), prioridadInicio = "" } = {}) {
  const tipo = "reporteSeg";
  const contextoVista = claveConsultaSeg(), vista = S.modo;
  const integrado = destino.id === "inicioConsulta";
  const ambitoReporte = integrado ? ambitoInicio : "";
  const carteraReporte = integrado ? proyectosAmbitoInicio(ambitoReporte) : S.proyectos;
  const idsAmbito = new Set(carteraReporte.map(p => p.id));
  const estatusInicio = estatusServidorAmbito(ambitoReporte);
  if (REP_SEG?.clave !== contextoVista) REP_SEG = null;
  // Las consultas rápidas no alteran la consulta independiente del módulo Seguimientos.
  const cache = integrado ? null : REP_SEG;
  const tabla = TABLAS[tipo] = { ids: new Set(cache?.seleccion || []), vista: cache?.vistaTabla || "", columna: cache?.columna || "", sentido: cache?.sentido || 1 };
  const columnas = COLUMNAS_SEGUIMIENTO.map(([id, t]) => ({
    id, t, orden: id === "fecha" ? r => r.instante : undefined
  }));
  const ordenBase = columnas.map(c => c.id);
  let ordenColumnas = [...new Set([...(cache?.ordenColumnas || ordenBase), ...ordenBase])].filter(id => ordenBase.includes(id));
  const visibles = new Set(cache?.columnas || ordenBase);
  let consultaPlegada = cache?.consultaPlegada ?? Boolean(cache?.aplicados);
  destino.innerHTML = `<section id="reporteSeguimientos">
    <header class="hero"><div class="row wrap"><h1 style="margin-right:auto">Reporte de seguimientos</h1>
      ${botonesExportar("data-seg-reporte-exportar")}</div></header>
    <div class="reporte-seg-consulta">
      <button type="button" class="reporte-seg-cabecera" data-seg-plegar aria-controls="segConsultaForm" aria-expanded="true"><span><strong>Consulta de registros</strong><small data-seg-alcance></small></span><span data-seg-chevron aria-hidden="true">⌃</span></button>
    <form id="segConsultaForm" class="reporte-seg-filtros">
      ${[["proyecto", "Proyecto", "Todos", "proyectos"], ["estatus", "Estatus del proyecto", "Todos"],
        ["bandera", "Bandera", "Todas"], ["prioridad", "Prioridad operativa", "Todas"], ["instancia", "Instancia vinculada", "Todas", "instancias"],
        ["responsable", "Responsable del proyecto", "Todos", "responsables"]].map(([id, etiqueta, opcion, plural]) =>
          `<div class="f reporte-seg-filtro" ${integrado && ["estatus", "prioridad"].includes(id) ? "hidden" : ""}>
            <span id="reporteSegFiltro-${id}">${etiqueta}</span>
            <details name="reporte-seg-filtros" data-filtro-seg="${id}">
              <summary aria-labelledby="reporteSegFiltro-${id} reporteSegValor-${id}"><span id="reporteSegValor-${id}">${opcion}</span></summary>
              <div class="reporte-seg-menu">
                <span class="rt-search pro-buscar seg-buscar-opciones"><input type="search" aria-label="Buscar opciones de ${etiqueta}" placeholder="Buscar opción…" autocomplete="off"><button type="button" class="rt-clear" data-seg-limpiar-opciones aria-label="Limpiar búsqueda de opciones" title="Limpiar búsqueda">×</button></span>
                <div class="reporte-seg-opciones" role="group" aria-labelledby="reporteSegFiltro-${id}"></div>
                <p class="muted xs" role="status" hidden>Sin coincidencias.</p>
                ${plural ? `<button type="button" class="rt-btn reporte-seg-todos" data-restablecer-filtro>Restablecer a ${opcion.toLowerCase()}</button>` : ""}
              </div>
              <select name="${id}" data-etiqueta="${etiqueta}" data-opcion-todos="${opcion}" ${plural ? `multiple data-plural="${plural}"` : ""} hidden></select>
            </details>
          </div>`).join("")}
      <label class="f">Desde<input name="desde" type="date"></label>
      <label class="f">Hasta<input name="hasta" type="date"></label>
      <div class="reporte-seg-acciones">
        <button type="reset" class="rt-btn">Limpiar filtros</button>
        <button type="submit" class="btn pri" data-seg-reporte-consultar>Consultar</button>
      </div>
    </form></div>
    <div class="reporte-seg-resultados" data-seg-resultados hidden>
      <div class="row wrap reporte-seg-resultados-titulo"><strong>Resultados</strong><span class="muted xs" data-seg-total></span></div>
    <div class="rt-bar reporte-seg-barra-resultados" data-reporte-seg-controles hidden>
      <label class="f reporte-seg-buscar"><span class="rt-search pro-buscar"><input type="search" name="q" form="segConsultaForm" aria-label="Buscar / filtrar resultados cargados" placeholder="Buscar / filtrar resultados" autocomplete="off">
        <button type="button" class="rt-clear" data-reporte-seg-limpiar aria-label="Limpiar búsqueda" title="Limpiar búsqueda">×</button></span></label>
      <button type="button" class="rt-btn" data-seg-refrescar title="Actualizar consulta" aria-label="Actualizar consulta">↻</button>
      ${filtroSeleccionHTML(tipo)}
      <button type="button" class="rt-btn" data-reporte-seg-columnas aria-controls="reporteSegColumnas" aria-expanded="false">Columnas</button>
    </div>
    <div class="rcols reporte-seg-columnas" id="reporteSegColumnas" hidden>
      <div class="row wrap"><strong>Configurar columnas</strong><button type="button" class="rt-btn" data-seg-restablecer>Restablecer</button></div>
      <span class="muted xs">Arrastra para ordenar o utiliza las flechas.</span>
      <div data-seg-lista-columnas></div>
    </div></div>
    <p class="muted sm" data-seg-reporte-estado role="status"></p>
    <div class="reporte-seg-carga" data-seg-reporte-carga role="status" hidden>
      <span class="spinner" aria-hidden="true"></span>
      <strong>Consultando seguimientos…</strong>
      <span data-seg-reporte-progreso>Consultando registros autorizados…</span>
      <progress aria-label="Consulta de seguimientos"></progress>
    </div>
    <div id="reporteSegTabla"></div>
    <div class="rt-bar" data-seg-reporte-paginas hidden>
      <button type="button" class="rt-btn" data-seg-paso="-1">Anterior</button>
      <span data-seg-pagina></span>
      <button type="button" class="rt-btn" data-seg-paso="1">Siguiente</button>
    </div>
  </section>`;
  const panel = $("#reporteSeguimientos"), form = panel.querySelector("form");
  const estado = panel.querySelector("[data-seg-reporte-estado]"), salida = $("#reporteSegTabla");
  const controles = panel.querySelector("[data-reporte-seg-controles]");
  const selectorColumnas = $("#reporteSegColumnas");
  const botonColumnas = panel.querySelector("[data-reporte-seg-columnas]");
  const limpiar = panel.querySelector("[data-reporte-seg-limpiar]");
  const bloqueResultados = panel.querySelector("[data-seg-resultados]");
  const plegar = panel.querySelector("[data-seg-plegar]");
  const refrescar = panel.querySelector("[data-seg-refrescar]");
  const listaColumnas = selectorColumnas.querySelector("[data-seg-lista-columnas]");
  const botonConsultar = panel.querySelector("[data-seg-reporte-consultar]");
  const indicador = panel.querySelector("[data-seg-reporte-carga]");
  const barraProgreso = indicador.querySelector("progress");
  const textoProgreso = indicador.querySelector("[data-seg-reporte-progreso]");
  const paginas = panel.querySelector("[data-seg-reporte-paginas]");
  const exportar = [...panel.querySelectorAll("[data-seg-reporte-exportar]")];
  const vigente = () => panel.isConnected && location.hash === (integrado ? "#/inicio" : "#/seguimientos") && (!integrado || (consultaInicio?.tipo === "seguimientos" && ambitoInicio === ambitoReporte)) && hasToken() && contextoVista === claveConsultaSeg();
  const consultar = (f, { proyectos } = {}) => {
    const ids = integrado
      ? [...idsAmbito].filter(id => (!f.proyectos.length || f.proyectos.includes(id)) && (!proyectos || proyectos.has(id)))
      : proyectos ? [...proyectos].filter(id => !f.proyectos.length || f.proyectos.includes(id)) : f.proyectos;
    if ((integrado || proyectos) && !ids.length) return Promise.resolve([]);
    return consultarSeguimientos({ consultar: api, vista, vigente, preparar: filasReporteSeguimientos, filtros: { ...f, proyectos: ids } })
      .then(filas => integrado ? filas.filter(r => idsAmbito.has(r.proyectoId) && estatusEnAmbito(ambitoReporte, r.estatusId)) : filas);
  };
  let registros = cache?.registros || [], aplicados = cache?.aplicados || null, cargando = false, exportando = false, pagina = cache?.pagina || 0;
  const restaurar = prioridadInicio ? { estatus: estatusInicio, prioridad: prioridadInicio } : (cache?.filtros || aplicados);
  let avisoCache = cache?.aviso || "";

  const filtrosDesplegables = new Map([...form.querySelectorAll("[data-filtro-seg]")].map(
    desplegable => [desplegable.dataset.filtroSeg, conectarFiltroSeguimientos(desplegable)]
  ));
  const filtros = () => {
    const datos = new FormData(form);
    const multiples = {};
    for (const [campo, clave] of [["proyecto", "proyectos"], ["instancia", "instancias"], ["responsable", "responsables"]]) {
      multiples[clave] = datos.getAll(campo).sort();
      datos.delete(campo);
    }
    return { ...Object.fromEntries(datos), ...multiples, ...(integrado ? { estatus: estatusInicio, prioridad: prioridadInicio } : {}) };
  };
  const periodoValido = f => !f.desde || !f.hasta || f.desde <= f.hasta;
  const valor = (c, r) => valorSeguimiento(r, c.id);
  const columnasVisibles = () => ordenColumnas.filter(id => visibles.has(id)).map(id => columnas.find(c => c.id === id));
  const soloMarcadas = () => !tabla.vista && tabla.ids.size > 0;
  const filasExportables = filas => soloMarcadas() ? filas.filter(r => tabla.ids.has(r.id)) : filas;
  const sinBusqueda = ({ q, ...resto }) => resto;
  const criteriosPendientes = () => !aplicados || JSON.stringify(sinBusqueda(filtros())) !== JSON.stringify(sinBusqueda(aplicados));
  const filasConsulta = cols => aplicados && !criteriosPendientes() && !cargando
    ? filasTabla(tipo, filtrarSeguimientos(registros, filtros()), cols, valor) : [];
  tabla.actualizarExportacion = () => {
    const filas = filasConsulta(columnasVisibles());
    for (const boton of exportar) boton.disabled = exportando || !filasExportables(filas).length;
  };
  function pintar() {
    if (!vigente()) return;
    const f = filtros(), cols = columnasVisibles(), pendientes = criteriosPendientes();
    limpiar.disabled = !f.q;
    botonConsultar.disabled = cargando || exportando || !periodoValido(f);
    botonConsultar.textContent = pendientes ? "Consultar" : "Actualizar";
    const criterios = [...form.querySelectorAll("select")].filter(el => el.value).map(el => el.dataset.etiqueta + ": " + [...el.selectedOptions].map(o => o.text).join(", "));
    if (integrado && !estatusInicio) criterios.unshift("Estatus del proyecto: " + etiquetaAmbitoInicio(ambitoReporte));
    if (f.desde || f.hasta) criterios.push([f.desde || "Inicio", f.hasta || "Hoy"].join(" – "));
    panel.querySelector("[data-seg-alcance]").textContent = (criterios.length ? "Consulta filtrada · " + criterios.join(" · ") : "Consulta completa · Todos los registros autorizados") + (aplicados && pendientes ? " · Cambios sin consultar" : "");
    form.hidden = consultaPlegada;
    plegar.setAttribute("aria-expanded", String(!consultaPlegada));
    panel.querySelector("[data-seg-chevron]").textContent = consultaPlegada ? "⌄" : "⌃";
    bloqueResultados.hidden = !aplicados || pendientes || cargando;
    refrescar.disabled = cargando || exportando || pendientes;
    panel.querySelector("[data-seg-total]").textContent = registros.length + " registros cargados";
    const filas = filasConsulta(cols);
    for (const boton of exportar) boton.disabled = exportando || !filasExportables(filas).length;
    controles.hidden = cargando || pendientes;
    if (controles.hidden) {
      selectorColumnas.hidden = true;
      botonColumnas.setAttribute("aria-expanded", "false");
    }
    estado.textContent = !periodoValido(f) ? "La fecha Desde debe ser anterior o igual a Hasta."
      : cargando ? "" : pendientes ? "Define los filtros y pulsa Consultar." : `${filas.length} de ${registros.length} registros cargados${avisoCache ? " · " + avisoCache : ""}`;
    const totalPaginas = Math.ceil(filas.length / FILAS_PAGINA_SEGUIMIENTO);
    pagina = Math.max(0, Math.min(pagina, totalPaginas - 1));
    if (!integrado && vigente()) REP_SEG = { clave: contextoVista, registros, aplicados, filtros: f, pagina, columnas: [...visibles], ordenColumnas: [...ordenColumnas], consultaPlegada, seleccion: [...tabla.ids], vistaTabla: tabla.vista, columna: tabla.columna, sentido: tabla.sentido, aviso: avisoCache };
    const inicio = pagina * FILAS_PAGINA_SEGUIMIENTO;
    const filasPagina = filas.slice(inicio, inicio + FILAS_PAGINA_SEGUIMIENTO);
    paginas.hidden = totalPaginas < 2;
    paginas.querySelector("[data-seg-pagina]").textContent = `Página ${pagina + 1} de ${totalPaginas}`;
    paginas.querySelector('[data-seg-paso="-1"]').disabled = pagina === 0;
    paginas.querySelector('[data-seg-paso="1"]').disabled = pagina + 1 >= totalPaginas;
    if (cargando || pendientes) {
      salida.replaceChildren();
      return;
    }
    repintarTabla(tipo, () => filas.length ? `<div class="rtable reporte-seg-tabla" tabindex="0" role="region" aria-label="Seguimientos de la consulta"><table>
      ${cabeceraTabla(tipo, cols)}
      <tbody>${filasPagina.map((r, i) => `<tr class="${tabla.ids.has(r.id) ? "sel" : ""}">${celdasSeleccion(tipo, r.id, inicio + i, `seguimiento ${inicio + i + 1}`)}${cols.map(c => {
        const texto = esc(valor(c, r) || "—");
        if (c.id === "proyecto") return `<td><button type="button" class="pro-tabla-abrir" data-pry="${esc(r.proyectoId)}">${texto}</button></td>`;
        if(c.id==="hilo")return `<td>${r.tieneHilo?`<button class="btn sm seg-link-hilo" data-seg-report="${esc(r.segId)}" data-seg-proyecto="${esc(r.proyectoId)}" data-seg-hilo-modo="1" aria-label="Ver hilo" title="Ver hilo">${iconoHilo}</button>`:""}</td>`;
        if(c.id==="nota")return `<td class="t-req"><button type="button" class="seg-nota-abrir" data-seg-report="${esc(r.segId)}" data-seg-proyecto="${esc(r.proyectoId)}">${texto}</button></td>`;
        if (c.id === "bandera") return `<td>${etiquetaFiltroBandera(r.banderaId)}</td>`;
        return `<td${c.id === "nota" ? ' class="t-req"' : ""}>${texto}</td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">${registros.length ? "Sin seguimientos en esta consulta." : (integrado ? "No hay seguimientos que coincidan con este indicador." : "No hay seguimientos en los proyectos de esta vista.")}</div>`);
  }
  pintarTablaReporteSeg = pintar;

  function llenarFiltros() {
    const opciones = {
      proyecto: carteraReporte.map(p => [p.id, [p.folio, p.nombre].filter(Boolean).join(" · "), p.folio, p.folio ? p.nombre : ""]),
      estatus: [...Object.entries(ESTATUS), ["SIN_ASIGNAR", "Sin asignar"]],
      bandera: Object.entries(SEG_BANDERAS).map(([id, b]) => [id, b.nombre]),
      prioridad: PRIORIDADES_SEG.map(([id, etiqueta]) => [id, etiqueta]),
      instancia: [
        ...registros.flatMap(r => r.instancias.map(i => [i.id, i.nombre])),
        ...instanciasActivas().filter(i => i.id && etiquetaIns(i)).map(i => [i.id, etiquetaIns(i), i.siglas, i.siglas ? i.nombre : ""])
      ],
      responsable: carteraReporte.map(p => [responsableReporteId(p), responsable(p) || "Sin asignar"])
    };
    for (const [campo, pares] of Object.entries(opciones)) {
      const select = form.elements[campo];
      const seleccionados = new Map([...select.selectedOptions].filter(o => o.value).map(o => [o.value, o]));
      const catalogo = new Map(pares.map(([id, etiqueta, codigo, nombre]) => [String(id), { etiqueta, codigo, nombre }]));
      if (campo !== "proyecto") {
        for (const [id, anterior] of seleccionados) {
          if (!catalogo.has(id)) catalogo.set(id, { etiqueta: anterior.text, ...anterior.dataset });
        }
      }
      const valores = [...catalogo].sort((a, b) => ordenTexto.compare(a[1].etiqueta, b[1].etiqueta));
      const elementos = valores.map(([id, { etiqueta, codigo, nombre }]) => {
        const opcion = new Option(etiqueta, id, false, seleccionados.has(id));
        opcion.dataset.codigo = codigo || "";
        opcion.dataset.nombre = nombre || "";
        return opcion;
      });
      if (!select.multiple) elementos.unshift(new Option(select.dataset.opcionTodos, "", true, !seleccionados.size));
      select.replaceChildren(...elementos);
      filtrosDesplegables.get(campo)();
    }
  }

  async function cargar() {
    const f = filtros();
    if (cargando || exportando || !periodoValido(f)) return;
    cargando = true;
    indicador.hidden = false;
    barraProgreso.removeAttribute("value");
    textoProgreso.textContent = "Consultando registros autorizados…";
    pintar();
    let errorConsulta = "";
    try {
      const resultado = await consultar(f);
      avisoCache = "";
      aplicados = f;
      registros = resultado;
      consultaPlegada = true;
      pagina = 0;
      tabla.ids.clear();
      tabla.vista = "";
      panel.querySelector("[data-tabla-vista]").value = "";
      llenarFiltros();
    } catch (error) {
      if (error instanceof ApiError && vigente() && error.code === "AUTH_REQUIRED") pantalla("login");
      errorConsulta = error.message || "No se pudo completar la consulta. Vuelve a pulsar Consultar.";
    } finally {
      cargando = false;
      indicador.hidden = true;
      if (vigente()) {
        pintar();
        if (errorConsulta) estado.textContent = errorConsulta;
      }
    }
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    cargar();
  });
  form.addEventListener("change", pintar);
  plegar.addEventListener("click", () => { consultaPlegada = !consultaPlegada; pintar(); });
  refrescar.addEventListener("click", cargar);
  paginas.addEventListener("click", e => {
    const boton = e.target.closest("[data-seg-paso]");
    if (!boton) return;
    pagina += Number(boton.dataset.segPaso);
    pintar();
  });
  form.elements.q.addEventListener("input", () => { pagina = 0; pintar(); });
  limpiar.addEventListener("click", () => {
    form.elements.q.value = "";
    pagina = 0;
    form.elements.q.focus();
    pintar();
  });
  botonColumnas.addEventListener("click", () => {
    selectorColumnas.hidden = !selectorColumnas.hidden;
    botonColumnas.setAttribute("aria-expanded", String(!selectorColumnas.hidden));
  });
  function renderColumnas() {
    listaColumnas.innerHTML = ordenColumnas.map((id,i) => {
      const c = columnas.find(c => c.id === id);
      return '<div class="reporte-seg-columna" data-seg-col-id="'+esc(id)+'"><button type="button" class="seg-col-agarre" aria-label="Arrastrar '+esc(c.t)+'" title="Arrastrar">⠿</button><label class="check"><input type="checkbox" value="'+esc(id)+'" '+(visibles.has(id)?"checked":"")+'> '+esc(c.t)+'</label><button type="button" class="rt-btn" data-seg-mover="-1" aria-label="Subir '+esc(c.t)+'" '+(i===0?"disabled":"")+'>↑</button><button type="button" class="rt-btn" data-seg-mover="1" aria-label="Bajar '+esc(c.t)+'" '+(i===ordenColumnas.length-1?"disabled":"")+'>↓</button></div>';
    }).join("");
  }
  function moverColumna(id, destino) {
    const origen = ordenColumnas.indexOf(id);
    if (origen < 0 || destino < 0 || destino >= ordenColumnas.length || origen === destino) return;
    ordenColumnas.splice(origen,1);
    ordenColumnas.splice(destino,0,id);
    renderColumnas();
    pintar();
  }
  listaColumnas.addEventListener("click", e => {
    const boton = e.target.closest("[data-seg-mover]");
    if (!boton) return;
    const id = boton.closest("[data-seg-col-id]").dataset.segColId;
    moverColumna(id, ordenColumnas.indexOf(id) + Number(boton.dataset.segMover));
  });
  let arrastre = null;
  listaColumnas.addEventListener("pointerdown", e => {
    const agarre = e.target.closest(".seg-col-agarre");
    if (!agarre || !e.isPrimary || e.button !== 0) return;
    const fila = agarre.closest("[data-seg-col-id]");
    arrastre = { id: fila.dataset.segColId, puntero: e.pointerId, fila, destino: fila };
    agarre.setPointerCapture(e.pointerId);
    fila.classList.add("seg-col-arrastrando");
    e.preventDefault();
  });
  listaColumnas.addEventListener("pointermove", e => {
    if (!arrastre || arrastre.puntero !== e.pointerId) return;
    const destino = document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-seg-col-id]");
    if (!destino || !listaColumnas.contains(destino)) return;
    arrastre.destino.classList.remove("seg-col-destino");
    arrastre.destino = destino;
    destino.classList.add("seg-col-destino");
  });
  function terminarArrastre(e, aplicar) {
    if (!arrastre || arrastre.puntero !== e.pointerId) return;
    const { id, fila, destino } = arrastre;
    arrastre = null;
    fila.classList.remove("seg-col-arrastrando");
    destino.classList.remove("seg-col-destino");
    if (aplicar) moverColumna(id, ordenColumnas.indexOf(destino.dataset.segColId));
  }
  listaColumnas.addEventListener("pointerup", e => terminarArrastre(e,true));
  listaColumnas.addEventListener("pointercancel", e => terminarArrastre(e,false));
  listaColumnas.addEventListener("lostpointercapture", e => terminarArrastre(e,false));
  selectorColumnas.querySelector("[data-seg-restablecer]").addEventListener("click", () => {
    ordenColumnas = [...ordenBase];
    visibles.clear();
    ordenBase.forEach(id => visibles.add(id));
    renderColumnas();
    pintar();
  });
  renderColumnas();
  selectorColumnas.addEventListener("change", ({ target }) => {
    if (target.type !== "checkbox") return;
    const id = target.value;
    if (target.checked) visibles.add(id);
    else if (visibles.size > 1) {
      visibles.delete(id);
      if (tabla.columna === id) tabla.columna = "";
    } else target.checked = true;
    pintar();
  });
  form.addEventListener("reset", () => {
    const busqueda = form.elements.q.value;
    queueMicrotask(() => {
      form.elements.q.value = busqueda;
      if (integrado) { form.elements.estatus.value = estatusInicio; form.elements.prioridad.value = prioridadInicio; }
      for (const sincronizar of filtrosDesplegables.values()) sincronizar();
      pintar();
    });
  });
  for (const boton of exportar) boton.addEventListener("click", async () => {
    if (exportando || cargando || criteriosPendientes()) return;
    const f = filtros();
    if (!periodoValido(f)) return;
    const criterios = [...form.querySelectorAll("select")].filter(el => el.value)
      .map(el => {
        if (!el.multiple) return `${el.dataset.etiqueta} · ${el.selectedOptions[0].text}`;
        const opciones = [...el.selectedOptions];
        const codigos = opciones.slice(0, 8).map(o => o.dataset.codigo || o.text);
        return `${el.dataset.etiqueta} · ${codigos.join(", ")}${opciones.length > 8 ? ` y ${opciones.length - 8} más` : ""}`;
      });
    if (integrado && !estatusInicio) criterios.unshift("Estatus del proyecto · " + etiquetaAmbitoInicio(ambitoReporte));
    const cols = columnasVisibles();
    const permitidas = filasExportables(filasConsulta(cols));
    const orden = new Map(permitidas.map((r, i) => [r.id, i]));
    if (soloMarcadas()) criterios.push("Renglones seleccionados");
    else if (tabla.vista) criterios.push(VISTAS_SELECCION[tabla.vista]);
    if (f.q.trim()) criterios.push(`Búsqueda: ${f.q.trim()}`);
    if (f.desde) criterios.push(`Desde ${f.desde}`);
    if (f.hasta) criterios.push(`Hasta ${f.hasta}`);
    exportando = true;
    pintar();
    try {
      await tarea(async () => {
        const proyectosExportables = new Set(permitidas.map(r => r.proyectoId));
        const filas = filtrarSeguimientos(await consultar(f, { proyectos: proyectosExportables }), f)
          .filter(r => orden.has(r.id)).sort((a, b) => orden.get(a.id) - orden.get(b.id));
        if (!filas.length) throw new Error("No hay seguimientos disponibles para exportar con estos filtros.");
        const entidad = S.ctx?.eo?.nombreMostrar || S.ctx?.eo?.nombre || S.ctx?.enteOperador?.nombre;
        await generarReporteSeguimientos(boton.dataset.segReporteExportar, filas, {
          columnas: cols.map(c => [c.id, c.t]),
          base: `Seguimientos_GESTION_${vista}_${hoyYmd()}`,
          titulo: ["Reporte de seguimientos", entidad, `Vista ${MODOS[vista].t}`].filter(Boolean).join(" · "),
          filtros: criterios.join(" | ") || "Todos los seguimientos de la vista",
          autor: nombreMostrar(), cargarPdf: cargarJsPdfApp,
          descargar: (blob, nombre) => {
            verificarConsultaSeguimientos(vigente);
            descargarArchivo(blob, nombre);
          }
        });
      }, { mensajeCarga: "Validando el alcance y preparando el reporte de seguimientos…" });
    } finally {
      exportando = false;
      if (vigente()) pintar();
    }
  });
  llenarFiltros();
  if (restaurar) {
    for (const campo of ["q", "desde", "hasta", "estatus", "bandera", "prioridad"]) form.elements[campo].value = restaurar[campo] || "";
    for (const [campo, clave] of [["proyecto", "proyectos"], ["instancia", "instancias"], ["responsable", "responsables"]]) {
      const ids = new Set(restaurar[clave] || []);
      for (const opcion of form.elements[campo].options) opcion.selected = ids.has(opcion.value);
    }
    for (const sincronizar of filtrosDesplegables.values()) sincronizar();
  }
  pintar();
  if (prioridadInicio) cargar();
}

function selectorCategoriaSeg() {
  const opciones = [{ id: "", etiqueta: "Proyecto en general" }, ...S.det.checklist];
  return `<details class="seg-categoria">
    <summary>Categoría <span data-seg-cat-valor>Proyecto en general</span></summary>
    <div class="seg-instancias-opciones">
      <label class="f"><input type="search" data-seg-cat-buscar aria-label="Filtrar categorías" placeholder="Filtrar…" autocomplete="off"></label>
      <div class="seg-instancias-lista">${opciones.map(x => `<button type="button" data-seg-cat-opcion="${esc(x.id)}" aria-pressed="${!x.id}">${esc(x.etiqueta)}</button>`).join("")}</div>
      <p class="muted sm" data-seg-cat-vacio hidden>Sin coincidencias.</p>
    </div>
    <input type="hidden" id="segReq">
  </details>`;
}

document.addEventListener("input", e => {
  if (!e.target.matches("[data-seg-cat-buscar]")) return;
  const selector = e.target.closest(".seg-categoria");
  const q = norm(e.target.value).trim();
  const opciones = [...selector.querySelectorAll("[data-seg-cat-opcion]")];
  opciones.forEach(opcion => { opcion.hidden = !norm(opcion.textContent).includes(q); });
  selector.querySelector("[data-seg-cat-vacio]").hidden = opciones.some(opcion => !opcion.hidden);
});

document.addEventListener("click", e => {
  const opcion = e.target.closest("[data-seg-cat-opcion]");
  if (!opcion) return;
  const selector = opcion.closest(".seg-categoria");
  selector.querySelectorAll("[data-seg-cat-opcion]").forEach(boton => {
    boton.setAttribute("aria-pressed", String(boton === opcion));
  });
  const campo = selector.querySelector("#segReq");
  campo.value = opcion.dataset.segCatOpcion;
  campo.dispatchEvent(new Event("change", { bubbles: true }));
  selector.querySelector("[data-seg-cat-valor]").textContent = opcion.textContent;
  const filtro = selector.querySelector("[data-seg-cat-buscar]");
  filtro.value = "";
  filtro.dispatchEvent(new Event("input", { bubbles: true }));
  selector.open = false;
  selector.querySelector("summary").focus();
});

function vistaSeguimiento() {
  const p = S.det.proyecto;
  const abierto = puedeAnotar();
  return `${abierto ? `<div class="card compose" id="segNuevo">
      <div class="seg-nuevo-cabecera">
        <button type="button" class="seg-plegar" data-act="plegarSeguimiento" aria-expanded="true" aria-controls="segCampos">Nuevo seguimiento</button>
        ${S.ctx?.reglas?.cargaSeguimiento && S.ctx?.drive?.conectado ? `<button type="button" class="btn sm" data-act="anotarGeneral" data-adjuntar-al-guardar="1" title="Guardar seguimiento y adjuntar documentos">📎 Adjuntar</button>` : ""}
        <button type="button" id="segGuardar" class="btn act-icon save-icon" data-act="anotarGeneral" title="Guardar seguimiento" aria-label="Guardar seguimiento" disabled>${iconoGuardar}</button>
      </div>
      <div id="segCampos">
      <label class="f"><textarea id="segNota" aria-label="Anotación" rows="3" maxlength="2000" placeholder="Escribe una anotación del proyecto: gestiones, acuerdos, llamadas…"></textarea></label>
      <div class="seg-selectores">
        ${selectorCategoriaSeg()}
        ${camposAccionSeguimiento()}
    ${selectorInstanciasSeg("segInstancias")}
      </div>
      <div class="row wrap">
        ${actsDe(p.id).length ? `<select id="segAct"><option value="">Sin relacionar con actividad</option>${actsDe(p.id).map(a => `<option value="${esc(idDe(a))}" data-cumplible="${rolApp() !== "CLIENTE" && puedeCumplir(a) ? 1 : ""}">${esc(fechaCorta(a))} · ${esc(titulo(a))}${cumplida(a) ? " (cumplida)" : ""}</option>`).join("")}</select>` : ""}
      </div>
      <div class="row wrap">
        <label class="check" id="segCumpleBox" hidden><input type="checkbox" id="segCumple"> Da por cumplida y cierra la actividad (sin modificaciones posteriores)</label>
        ${consultaSegHTML("segVis")}
      </div></div></div>` : ""}
    ${barraSeg()}
    <div id="segTabla">${tablaSeg()}</div>`;
}

const diaHitoMX = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit" });
const fechaHito = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short", timeZone: "UTC" });

function estadoHito(hito, hoy) {
  const { fechaCompromiso, fechaCumplimiento, cumplido } = hito;
  if (cumplido) {
    if (fechaCompromiso && fechaCumplimiento > fechaCompromiso) return ["aviso", "Cumplido tarde"];
    return ["ok", "Cumplido"];
  }
  if (!fechaCompromiso) return ["neutro", "Sin fecha"];
  if (fechaCompromiso < hoy) return ["vencido", "Vencido"];
  if (fechaCompromiso === hoy) return ["aviso", "Vence hoy"];
  return ["previsto", "Programado"];
}

function vistaHitos() {
  const hitos = S.det.hitos || [];
  if (!hitos.length) return "";
  const hoy = diaHitoMX.format(new Date());
  const filas = hitos.map(hito => {
    const [color, estado] = estadoHito(hito, hoy);
    const { id, nombre, cumplido, fechaCompromiso, fechaCumplimiento } = hito;
    const marca = cumplido ? "✓" : "";
    const detalle = [nombre, estado, fechaCompromiso && `Fecha compromiso ${fechaCompromiso}`,
      fechaCumplimiento && `Cumplido el ${fechaCumplimiento}`].filter(Boolean).join(". ");
    const control = S.det.puedeMarcarHitos
      ? `<button type="button" class="hito-marca" role="checkbox" aria-checked="${Boolean(cumplido)}"
          aria-label="${esc(nombre)}" data-hito="${esc(id)}" data-on="${cumplido ? 0 : 1}">${marca}</button>`
      : `<span class="hito-marca" aria-hidden="true">${marca}</span>`;
    const fecha = fechaCompromiso ? `<time datetime="${esc(fechaCompromiso)}">${fechaHito.format(new Date(fechaCompromiso + "T00:00:00Z"))}</time>` : "";
    return `<li class="hito-paso hito-${color}" title="${esc(detalle)}">${control}
      <span class="hito-titulo">${esc(nombre)}</span>
      <small>${fecha ? fecha + " · " : ""}${estado}</small>
    </li>`;
  }).join("");
  return `<section class="card hitos-avance" aria-labelledby="tituloHitos">
    <h3 id="tituloHitos">Hitos</h3>
    <div class="hitos-desplazable" tabindex="0" role="region" aria-label="Secuencia de hitos">
      <ol class="hitos-linea">${filas}</ol>
    </div>
  </section>`;
}

function historialProyecto() {
  const movimientos = (S.det.seguimiento || []).filter(s => !esAnotacionSeg(s));
  if (!movimientos.length) return "";
  return `<details class="card historial-proyecto">
    <summary>Historial del proyecto (${movimientos.length})</summary>
    <ul class="pro-hist">${movimientos.map(s => `<li>
      <b>${esc(tituloMovimiento(s))}</b>
      <div class="muted xs">${esc(fechaHora(s.fechaRegistro))} · ${esc(autorSeg(s))}${s.referenciaEtiqueta ? ` · ${esc(s.referenciaEtiqueta)}` : ""}</div>
      ${s.nota ? `<p class="seg-texto">${esc(s.nota)}</p>` : ""}
    </li>`).join("")}</ul>
  </details>`;
}

function vistaFicha() {
  const p = S.det.proyecto;
  if(esReferenciado(p))return '<div class="empty">Ficha no disponible por referencia.</div>';
  const otorgantes = (p.otorgantes && p.otorgantes.length) ? p.otorgantes : (p.instanciaOtorganteId ? [{ instanciaId: p.instanciaOtorganteId, aportacion: null, resultado: "PENDIENTE" }] : []);
  const bloqueOtorgante = o => {
    const i = ins(o.instanciaId);
    const ef = i?.enlaceFormal;
    const r = RESULTADO[o.resultado] || RESULTADO.PENDIENTE;
    return `<div class="otg">
      <div class="row"><b>${esc(i?.siglas || i?.nombre || "—")}</b><span class="chip ${r.c}">${esc(r.t)}</span></div>
      ${i?.siglas ? `<div class="muted sm">${esc(i.nombre)}</div>` : ""}
      ${o.aportacion !== null && o.aportacion !== undefined ? `<div class="sm">Aportación: ${pesos(o.aportacion)}</div>` : ""}
      ${o.fechaResultado ? `<div class="muted xs">Resultado registrado: ${fecha(o.fechaResultado)}</div>` : ""}
      ${ef?.nombre ? `<div class="sm">Enlace formal: ${esc(ef.nombre)}${ef.cargo ? ` · ${esc(ef.cargo)}` : ""}
        ${ef.telefono ? `<br><a href="tel:${esc(ef.telefono.replace(/[^\d+]/g, ""))}">${esc(ef.telefono)}</a>` : ""}
        ${ef.email ? `<br><a href="mailto:${esc(ef.email)}">${esc(ef.email)}</a>` : ""}</div>` : ""}
    </div>`;
  };
  return `<div class="card ficha">
    ${p.descripcion ? `<p>${esc(p.descripcion)}</p>` : ""}
    <dl>
      <dt>Tipo de proyecto</dt><dd>${esc(tipoPry(p.tipoProyectoClave) || "—")}</dd>
      <dt>Valor</dt><dd>${pesos(p.valor)}</dd>
      <dt>Estatus</dt><dd>${chipEstatus(p)}</dd>
      <dt>Alta</dt><dd>${fecha(p.fechaAlta)}</dd>
    </dl>
    <h3 class="sub-h">${otorgantes.length > 1 ? "Instancias otorgantes" : "Instancia otorgante"}</h3>
    <div class="otgs">${otorgantes.map(bloqueOtorgante).join("") || `<p class="muted sm">Sin instancia otorgante.</p>`}</div>
    <p class="muted xs">Los datos del proyecto, su estatus y el resultado de cada otorgante los registra el ADM en el panel de SCaD Gestión.</p>
  </div>${historialProyecto()}`;
}

// ── Actividades: requeridas (ADM) y propias (colaborador) ────
// Los permisos por actividad (puedeEditar / puedeCumplir / puedePromover) los decide el backend.
const flag = (a, k) => a?.[k] === true;
const enEscritura = () => S.modo !== "INSTANCIA";
const misProyectos = () => (S.modo === "INSTANCIA" || S.modo === "OPERACION" || (esAdm() && S.modo === "DIRECCION")) ? S.proyectos.filter(p=>!esReferenciado(p)) : [];
const tiposActividad = () => S.ctx?.catalogos?.tiposActividad || [];
const puedeProgramar = () => S.modo === "INSTANCIA"
  ? S.ctx?.programacion?.puedeProgramarEnInstancia === true
  : S.ctx?.programacion?.puedeProgramar === true;
const esEncargadoActividad = a => {
  const uid = String(usr().usrId || "");
  return Boolean(uid && (String(a?.creadoPorId || "") === uid || String(a?.responsableId || "") === uid));
};
const puedeEditar = a => !cumplida(a) && esEncargadoActividad(a) && flag(a, "puedeEditar");
const puedeEliminar = a => !cumplida(a) && flag(a, "puedeEliminar");
const puedeCumplir = a => programada(a) && flag(a, "puedeCumplir");
const puedeAnotarActividad = a => Boolean(a?.id && a.proyectoId) && (esAdm() || (["OPERACION", "CLIENTE"].includes(rolApp()) && misProyectos().some(p => p.id === a.proyectoId)));
const puedePromover = a => !cumplida(a) && esAdm() && origenDe(a) === "USUARIO" && flag(a, "puedePromover");
const actsDe = pid => actividades(S.ctx).filter(a => (a.proyectosIds || [a.proyectoId]).includes(pid)).sort((x, y) => inicio(x) - inicio(y));
const pendientesAgenda = pid => actsDe(pid).filter(sinCumplir).length;
const fechaCorta = a => { const d = inicio(a); return isNaN(d) ? "Sin fecha" : d.toLocaleDateString("es-MX", { day: "2-digit", month: "short" }) + (todoDia(a) ? "" : " " + hora(a)); };
const pryEtq = a => { if(a.proyectos?.length)return a.proyectos.map(p=>[p.folio,p.nombre].filter(Boolean).join(" · ")).join("; "); const p = S.proyectos.find(x => x.id === a.proyectoId); return a.proyectoFolio || p?.folio ? `${a.proyectoFolio || p.folio} · ${a.proyectoNombre || p?.nombre || ""}` : (a.proyectoNombre || ""); };

async function recargarActividades() {
  try { const c = await contexto(); S.ctx = c; setContexto(c); } catch (_) { /* se conserva lo que había */ }
  repintarProgramacion(S.ctx);
}
async function trasActividad(r) {
  if (!r) return;
  cerrarDialogo();
  await recargarActividades();
  if (S.det) await abrirProyecto(S.det.proyecto.id, { silencioso: true });
  else if (!/^#\/programacion/.test(location.hash)) pintarLista();
}

function vistaAgenda() {
  const p = S.det.proyecto;
  if(esReferenciado(p))return '<div class="empty">Agenda no disponible por referencia.</div>';
  const L = actsDe(p.id);
  const puede = puedeProgramar() && misProyectos().some(x => x.id === p.id);
  return `<div class="row agenda-head"><p class="muted sm">Requeridas por el administrador y propias del equipo del proyecto.</p>${puede ? `<button type="button" class="btn pri sm" data-programar="${esc(p.id)}">+ Programar actividad</button>` : ""}</div>
    ${listaHtml(L, "Sin actividades para este proyecto.")}`;
}


async function cargarMinutaDocs(a,area){
  area.innerHTML='<h4>Documentos de la minuta</h4><p class="muted xs">Consultando documentos…</p>';
  try{
    const r=await api('MIN_DOC_LISTAR',{actividadId:a.id});if(!area.isConnected)return;
    a.archivosMinuta=r.archivos||[];
    area.innerHTML='<h4>Documentos de la minuta</h4>'+a.archivosMinuta.map(f=>'<div class="row wrap"><span style="flex:1;overflow-wrap:anywhere">'+esc(f.nombreOriginal||f.nombre)+'<br><small class="muted">'+esc(f.nombre)+'</small></span><button class="btn" data-ver="'+esc(f.id)+'">Ver</button><button class="btn" data-descargar="'+esc(f.id)+'">Descargar</button></div>').join('')+(a.archivosMinuta.length?'':'<p class="muted xs">Sin documentos adjuntos.</p>');
    if(!r.puedeAdjuntar||!puedeEditar(a))return;
    if(!r.configurado){area.insertAdjacentHTML('beforeend','<p class="muted xs">Configura la carpeta Drive de Programación en el panel.</p>');return;}
    area.insertAdjacentHTML('beforeend','<label class="f">Documentos · Hasta 1 GB por archivo<input type="file" multiple></label><button class="btn" type="button">Adjuntar documentos</button><div class="upbar" hidden><span></span></div><p class="muted xs" role="status"></p>');
    const input=area.querySelector('input'),btn=input.closest('label').nextElementSibling,progress=area.querySelector('.upbar'),status=area.querySelector('[role=status]');
    let cola=null,subido=null,procesando=false;
    btn.onclick=async()=>{
      if(procesando)return;
      if(!cola){cola=Array.from(input.files||[]);if(!cola.length||cola.some(f=>!f.size||f.size>1073741824)){cola=null;status.textContent='Selecciona documentos de hasta 1 GB.';return;}}
      procesando=true;area.dataset.cargando='true';btn.disabled=true;input.disabled=true;progress.hidden=false;ocupado(true,'Cargando documentos de minuta…');
      const bloqueados=Array.from($('#dlg').querySelectorAll('button')).filter(b=>!b.disabled);bloqueados.forEach(b=>b.disabled=true);
      try{
        while(cola.length){
          const f=cola[0];status.textContent='Cargando '+f.name;
          if(!subido){const prep=await api('MIN_CARGA_PREPARAR',{actividadId:a.id,nombreArchivo:f.name,mimeType:f.type,tamano:f.size});const meta=await subirADrive(prep.uploadUrl,f,n=>progress.firstElementChild.style.width=n+'%');subido={cargaId:prep.cargaId,driveFileId:meta.id};}
          await api('MIN_CARGA_CONFIRMAR',{actividadId:a.id,...subido});subido=null;cola.shift();
        }
        await cargarMinutaDocs(a,area);aviso('Documentos adjuntados a la minuta.');
      }catch(e){status.textContent=e.message+' · '+cola.length+' pendiente(s)';btn.textContent='Reintentar pendientes';btn.disabled=false;}
      finally{procesando=false;delete area.dataset.cargando;ocupado(false);bloqueados.forEach(b=>{if(b.isConnected)b.disabled=false;});}
    };
  }catch(e){if(area.isConnected)area.textContent='Documentos de la minuta: '+e.message;}
}

function dlgActividad(id, fechaOcurrencia = "") {
  const a = buscarActividad(id, fechaOcurrencia);
  if (!a) { aviso("La actividad ya no está disponible.", "bad"); return; }
  const s = inicio(a), e = fin(a), propia = origenDe(a) === "USUARIO";
  const cuando = isNaN(s) ? "—" : todoDia(a) ? s.toLocaleDateString("es-MX", { dateStyle: "full" }) + " · Todo el día" : s.toLocaleString("es-MX", { dateStyle: "full", timeStyle: "short" });
  const fila = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
  const estado = cumplida(a) ? `<span class="chip ok">Cumplida · cerrada</span>` : sinCumplir(a) ? `<span class="chip bad">Sin cumplir</span>` : programada(a) ? `<span class="chip info">Programada</span>` : "";
  const puedeEnviarGoogle = /^#\/programacion(?:[/?]|$)/.test(location.hash)
    && Boolean(a.id) && !isNaN(s) && !todoDia(a) && !cumplida(a);
  const acciones = [
    puedeEnviarGoogle ? `<button type="button" class="btn cal-compact" data-gcal-piloto title="Enviar a Google Calendar" aria-label="Enviar a Google Calendar">${marcaCal}</button>` : "",
    puedeAnotarActividad(a) ? `<button type="button" class="btn" data-act-accion="anotar" data-act-id="${esc(idDe(a))}" data-act-inicio="${isNaN(s) ? "" : esc(s.toISOString())}">Registrar seguimiento</button>` : "",
    `<button type="button" class="btn act-icon" data-act-pdf title="Exportar actividad a PDF" aria-label="Exportar actividad a PDF">${iconoPdf}</button>`,
    puedeEditar(a) ? `<button type="button" class="btn act-icon save-icon" data-act-minuta title="Guardar minuta" aria-label="Guardar minuta">${iconoGuardar}</button>` : "",
    puedeCumplir(a) ? `<button class="btn complete-compact" data-act-accion="cumplir" data-act-id="${esc(idDe(a))}" title="Marcar cumplida" aria-label="Marcar cumplida">✓ <span>Cumplir</span></button>` : "",
    puedeEditar(a) ? `<button class="btn act-icon" data-act-accion="editar" data-act-id="${esc(idDe(a))}" title="Editar" aria-label="Editar">${iconoEditar}</button>` : "",
    puedeEliminar(a) ? `<button class="btn bad act-icon" data-act-accion="eliminar" data-act-id="${esc(idDe(a))}" title="Eliminar" aria-label="Eliminar">${iconoEliminar}</button>` : "",
    puedePromover(a) ? `<button class="btn" data-act-accion="promover" data-act-id="${esc(idDe(a))}">Convertir en requerida</button>` : "",
    a.proyectoId && S.proyectos.some(p => p.id === a.proyectoId) && S.det?.proyecto?.id !== a.proyectoId ? `<button class="btn ghost" data-act-accion="proyecto" data-act-id="${esc(idDe(a))}">Ver proyecto</button>` : ""
  ].filter(Boolean).join("");
  dialogo(`${acciones ? `<div class="act-acciones">${acciones}</div>` : ""}<div class="row wrap"><span class="chip" style="background:color-mix(in srgb,${colorDe(a)} 14%,#fff);color:${colorDe(a)}">${esc(tipoDe(a))}</span>${estado}</div>
    <h3>${esc(titulo(a))}</h3>
    <dl class="act-dl">
      ${fila("Proyecto", esc(pryEtq(a)) || (propia ? "" : "General de la EO"))}
      ${fila("Visible para",esc(alcanceTexto(a.gestionProgramacion)))}
      ${fila("Responsable", esc(a.responsableNombre || "Sin responsable designado"))}
      ${fila("Participantes",esc((a.participantes||[]).map(x=>x.nombre).join(", ")))}
      ${fila("Inicio", esc(cuando))}
      ${e && !isNaN(e) && !todoDia(a) ? fila("Término", esc(e.toLocaleString("es-MX", { dateStyle: "full", timeStyle: "short" }))) : ""}
      ${fila("Lugar", esc(lugar(a)))}
      ${fila("Detalle", esc(detalle(a)))}
      ${a.enlace ? fila("Enlace", `<a href="${esc(a.enlace)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>`) : ""}
      ${fila("Programó", esc(a.creadoPorNombre || "Sin información registrada"))}
      ${propia && a.visibleCliente && S.modo !== "INSTANCIA" ? fila("Visibilidad", "Visible para la instancia") : ""}
      ${cumplida(a) ? fila("Cumplimiento", esc([fecha(a.fechaCumplimiento), a.cumplidaPorNombre].filter(x => x && x !== "—").join(" · ")) + (a.notaCumplimiento ? `<br><span class="muted">${esc(a.notaCumplimiento)}</span>` : "")) : ""}
    </dl>

    ${asistenciaHtml(puedeEditar(a))}
    ${minutaEditorHtml(a.minuta, puedeEditar(a))}
    <section id="minutaDocs"></section>
    ${a.minutaFecha ? `<p class="muted xs">Último guardado: ${esc(fechaHora(a.minutaFecha))}${a.minutaPorNombre ? ` · ${esc(a.minutaPorNombre)}` : ""}</p>` : ""}
    ${cumplida(a) ? `<p class="muted xs">Actividad cerrada: sólo consulta y exportación PDF.</p>` : `<p class="muted xs">Marcar cumplida guarda la minuta y cierra la actividad. Después nadie podrá modificarla ni eliminarla.</p>`}
    `, null, { textoCerrar: "Cerrar" });
  conectarMinutaEditor($("#dlgBody"));
  conectarAsistencia($("#dlgBody"), a, a.minuta, {
    editable: puedeEditar(a), cerrada: cumplida(a), usuarios: usuariosAsistencia()
  });
  cargarMinutaDocs(a,$("#minutaDocs"));
  $("#dlgBody [data-act-pdf]").onclick = () => tarea(async () => {a.archivosMinuta=(await api("MIN_DOC_LISTAR",{actividadId:a.id})).archivos;return exportarActividadPdf(a, S.ctx?.eo?.nombre || S.ctx?.enteOperador?.nombre || "");});
  $("#dlg").classList.add("actividad");
  const guardarMinuta = $("#dlgBody [data-act-minuta]");
  const refrescarGuardado = vigilarGuardado($("#dlgBody"), guardarMinuta, () => JSON.stringify(leerMinuta($("#dlgBody"))));
  if (guardarMinuta) guardarMinuta.onclick = async () => {
    if (guardarMinuta.disabled) return;
    let minuta; try { minuta = leerMinuta($("#dlgBody")); } catch (error) { aviso(error.message,"bad"); return; }
    guardarMinuta.dataset.guardando = "true";
    guardarMinuta.disabled = true;
    try {
      const r = await tarea(() => api("ACT_MINUTA", { actividadId: a.id, revision: a.revision, minuta }), { mensajeOk: "Minuta guardada." });
      if (r) { await recargarActividades(); dlgActividad(a.id, fechaOcurrencia); }
    } finally { delete guardarMinuta.dataset.guardando; if (guardarMinuta.isConnected) refrescarGuardado?.(); }
  };
  const enviarGoogle = $("#dlgBody [data-gcal-piloto]");
  if (enviarGoogle) {
    enviarGoogle.addEventListener("click", async () => {
      enviarGoogle.disabled = true;
      try {
        const resultado = await tarea(() => api("GCAL_ENVIAR_PILOTO", {
          actividadId: a.id,
          inicio: s.toISOString()
        }), { mensajeCarga: "Enviando a Google Calendar…" });
        if (resultado?.enviado === true) aviso("Actividad disponible en Google Calendar.");
      } finally {
        enviarGoogle.disabled = false;
      }
    });
  }
}

function accionActividad(accion, id, fechaOcurrencia = "") {
  const a = buscarActividad(id, fechaOcurrencia);
  if (!a) return;
  if (accion === "anotar" && puedeAnotarActividad(a)) return dlgAnotarActividad(a);
  if (accion === "cumplir" && puedeCumplir(a)) {
    let minuta = a.minuta;
    try { if ($("#dlgBody [data-am-editor]")) minuta = leerMinuta($("#dlgBody")); } catch (error) { aviso(error.message, "bad"); return; }
    return dlgCumplir(a, minuta);
  }
  if (accion === "editar" && puedeEditar(a)) return dlgProgramar(a);
  if (accion === "proyecto") { cerrarDialogo(); S.tab = "agenda"; location.hash = `#/p/${a.proyectoId}`; return; }
  if (accion === "eliminar") return dialogo(`<h3>Eliminar actividad</h3><p>${esc(titulo(a))}</p><p class="muted sm">Se elimina de la programación. Esta acción no se puede deshacer.</p>`,
    () => tarea(() => api("ACT_ELIMINAR", { actividadId: a.id }), { mensajeOk: "Actividad eliminada." }).then(trasActividad), { textoBoton: "Eliminar", clase: "bad" });
  if (accion === "promover") return dialogo(`<h3>Convertir en requerida</h3><p>${esc(titulo(a))}</p><p class="muted sm">La actividad pasa a ser requerida para el proceso del proyecto: su autor ya no podrá editarla ni eliminarla y su cumplimiento corresponde al responsable.</p>`,
    () => tarea(() => api("ACT_PROMOVER", { actividadId: a.id }), { mensajeOk: "La actividad ahora es requerida." }).then(trasActividad), { textoBoton: "Convertir" });
}

function dlgAnotarActividad(a) {
  dialogo(`<h3>Registrar seguimiento</h3><p class="muted">${esc(titulo(a))} · ${esc(fechaCorta(a))}</p>
    <label class="f">Anotación<textarea id="actSegNota" rows="4" maxlength="2000" placeholder="Resultados, acuerdos, responsables y fechas…"></textarea></label>
    ${camposAccionSeguimiento()}
    ${selectorInstanciasSeg("actSegInstancias")}
    ${consultaSegHTML("actSegVis")}
    <p class="muted xs">La anotación queda vinculada a esta actividad en el Seguimiento del proyecto.</p>`,
  async () => {
    const boton = $('#dlgBody [data-dlg="ok"]');
    if (!boton || boton.disabled) return;
    const nota = $("#actSegNota").value.trim();
    if (!nota) { aviso("Escribe la anotación.", "bad"); return; }
    const accion = datosAccionSeguimiento($("#dlgBody"));
    if (!accion) return;
    const consulta=datosConsultaSeg("actSegVis");
    boton.disabled = true;
    try {
      const resultado = await tarea(() => api("ANOTAR", { vista: S.modo, proyectoId: a.proyectoId, actividadId: a.id, nota, ...accion, instanciasIds: leerInstanciasSeg("actSegInstancias"), ...consulta }));
      if (!resultado || !boton.isConnected) return;
      cerrarDialogo();
      if (S.det?.proyecto.id === a.proyectoId) await abrirProyecto(a.proyectoId, { silencioso: true });
      else await actualizarProyectoEnReporteSeg(a.proyectoId);
    } finally {
      boton.disabled = false;
    }
  }, { textoBoton: "Registrar" });
}

const usuariosAsistencia = () => S.ctx?.programacion?.gestionOpciones?.usuarios || [];

function dlgCumplir(a, minuta = a.minuta) {
  dialogo(`<h3>Marcar cumplida</h3><p class="muted">${esc(titulo(a))} · ${esc(fechaCorta(a))}</p>
    ${asistenciaHtml(true)}
    ${minutaEditorHtml(minuta, true)}
    <section id="minutaDocs"></section>
    <p class="am-cierre">Al confirmar, se guarda esta minuta y la actividad queda cumplida y cerrada. Nadie podrá modificarla ni eliminarla, incluido el administrador.</p>`,
  async () => {
    const boton = $('#dlgBody [data-dlg="ok"]');
    if (!boton || boton.disabled) return;
    let minuta; try { minuta = leerMinuta($("#dlgBody"), { cerrarAsistencia: true }); } catch (error) { aviso(error.message,"bad"); return; }
    boton.disabled = true;
    try { await tarea(() => api("ACT_CUMPLIR", { actividadId: a.id, revision: a.revision, minuta }), { mensajeOk: "Actividad cumplida y cerrada." }).then(trasActividad); }
    finally { boton.disabled = false; }
  }, { textoBoton: "Guardar y marcar cumplida" });
  conectarMinutaEditor($("#dlgBody"));
  conectarAsistencia($("#dlgBody"), a, minuta, { editable: true, usuarios: usuariosAsistencia() });
  cargarMinutaDocs(a,$("#minutaDocs"));
}

const hhmm = d => isNaN(d) ? "" : `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
function dlgProgramar(a = null, proyectoId = "", fechaSeleccionada = "") {
  if (a && !puedeEditar(a)) { aviso("Sólo quien programó o el responsable puede editar esta actividad abierta.", "bad"); return; }
  const P = misProyectos();
  const tipos = tiposActividad().filter(t => t.autorizado !== false || (a && t.etiqueta === tipoDe(a)));
  if (!a && !puedeProgramar()) { aviso("No tienes autorización para programar actividades.", "bad"); return; }
  if (!tipos.length) { aviso("No tienes tipos de actividad autorizados. El administrador los configura en Programación del panel.", "bad"); return; }
  const adm = esAdm();
  const requiereProyecto = false;
  const opcionesAlcance = S.ctx?.programacion?.gestionOpciones;
  if(!opcionesAlcance){aviso("Actualiza la conexión de Programación antes de continuar.","bad");return;}
  const pid = a ? (a.proyectoId || "") : (proyectoId || (P.length === 1 && requiereProyecto ? P[0].id : ""));
  const s = a ? inicio(a) : null, e = a ? fin(a) : null;
  const tipoSel = a ? tipoDe(a) : "";
  const permisos = a?.gestionProgramacion || { proyectosIds: a?.proyectosIds || (pid ? [pid] : []), visibilidad: a ? (pid ? { porProyecto: true } : { usuariosIds: [S.ctx.usuario.usrId] }) : { todos: true }, participantesIds: [] };
  dialogo(`<div class="prg-form">
    <details class="prg-form-main prg-form-bloque" id="prgBloqueActividad" open>
      <summary class="prg-form-heading">Actividad <i aria-hidden="true"></i></summary>
      <div class="prg-form-main-body">
      <label class="f">Nombre<input id="aTit" maxlength="180" value="${esc(a ? titulo(a) : "")}" placeholder="Ej. Llamada con el enlace de SIOP"></label>
      <div class="prg-form-pair">
        <label class="f">Tipo<select id="aTipo" required><option value="" ${!tipos.some(t=>t.etiqueta===tipoSel)?"selected":""}>Seleccionar</option>${tipos.map(t => `<option value="${esc(t.id)}" ${t.etiqueta === tipoSel ? "selected" : ""}>${esc(t.etiqueta)}</option>`).join("")}</select></label>
        <label class="f">Responsable<select id="aResponsable"><option value="">Sin asignar</option>${(opcionesAlcance.usuarios || []).map(u => `<option value="${esc(u.id)}" ${a?.responsableId === u.id ? "selected" : ""}>${esc(u.nombre)}</option>`).join("")}</select></label>
      </div>
      <fieldset class="prg-form-schedule">
        <legend>Horario</legend>
        <label class="check"><input type="checkbox" id="aTodo" ${a && todoDia(a) ? "checked" : ""}> Todo el día</label>
        <div class="grid3">
          <label class="f">Fecha<input type="date" id="aFecha" value="${esc(s ? isoDia(s) : fechaSeleccionada)}"></label>
          <label class="f">Inicio<input type="time" id="aHoraIni" value="${s && !todoDia(a) ? hhmm(s) : ""}" ${a && todoDia(a) ? "disabled" : ""}></label>
          <label class="f">Término<input type="time" id="aHoraFin" value="${e && !todoDia(a) ? hhmm(e) : ""}" ${a && todoDia(a) ? "disabled" : ""}></label>
        </div>
      </fieldset>
      </div>
    </details>
    <details class="prg-form-panel prg-form-part prg-form-bloque" id="prgBloqueParticipacion" open>
      <summary class="prg-form-heading">Participación <i aria-hidden="true"></i></summary>
      ${a?.vinculosRestringidos ? `<p class="muted xs prg-form-aviso">La actividad incluye proyectos fuera de tu acceso; sus vínculos se conservarán al guardar.</p>` : ""}
      ${alcanceFormulario(opcionesAlcance, permisos)}
    </details>
    <details class="prg-form-panel prg-form-lugar prg-form-bloque" id="prgBloqueLugar" open>
      <summary class="prg-form-heading">Lugar, detalle y enlace <span>Opcional</span><i aria-hidden="true"></i></summary>
      <div class="prg-form-panel-body">
        <div class="prg-form-pair">
          <label class="f">Lugar<input id="aLugar" maxlength="240" placeholder="Lugar de la actividad" value="${esc(a ? lugar(a) : "")}"></label>
          <label class="f">Enlace<input id="aEnl" type="url" maxlength="500" value="${esc(a?.enlace || "")}" placeholder="https://"></label>
        </div>
        <label class="f">Detalle<textarea id="aDet" rows="3" placeholder="Indicaciones o información complementaria…">${esc(a ? detalle(a) : "")}</textarea></label>
      </div>
    </details>
  </div>
`,
  () => {
    const fechaV = $("#aFecha").value, todo = $("#aTodo").checked, hi = $("#aHoraIni").value, hf = $("#aHoraFin").value;
    if (!$("#aTipo").value) { $("#prgBloqueActividad").open=true; aviso("Selecciona el tipo de actividad.", "bad"); $("#aTipo").focus(); return; }
    let alcance;try{alcance=a?.vinculosRestringidos ? {...a.gestionProgramacion} : leerAlcance($("#dlgBody"));}catch(error){$("#prgBloqueParticipacion").open=true; aviso(error.message,"bad");return;}
    const datos = {
      revision: a?.revision || "", responsableId: $("#aResponsable").value,
      ...alcance, actividadId: a?.id || "", proyectoId: alcance.proyectosIds[0] || "", titulo: $("#aTit").value.trim(), tipoId: $("#aTipo").value,
      todoElDia: todo, lugar: $("#aLugar").value.trim(), descripcion: $("#aDet").value.trim(), enlace: $("#aEnl").value.trim(),
      vista: S.modo, visibleCliente: $("#aVis")?.checked === true
    };
    if (requiereProyecto && !datos.proyectoId) { $("#prgBloqueParticipacion").open=true; aviso("Elige el proyecto.", "bad"); return; }
    if (!datos.titulo) { $("#prgBloqueActividad").open=true; aviso("Escribe el nombre de la actividad.", "bad"); return; }
    if (!fechaV || (!todo && !hi)) { $("#prgBloqueActividad").open=true; aviso(todo ? "Indica la fecha." : "Indica la fecha y la hora de inicio.", "bad"); return; }
    if (datos.enlace && !/^https?:\/\//i.test(datos.enlace)) { $("#prgBloqueLugar").open=true; aviso("El enlace debe iniciar con https://", "bad"); return; }
    const ini = new Date(`${fechaV}T${todo ? "00:00" : hi}`);
    const fn = !todo && hf ? new Date(`${fechaV}T${hf}`) : null;
    if (fn && fn <= ini) { $("#prgBloqueActividad").open=true; aviso("La hora de término debe ser posterior al inicio.", "bad"); return; }
    datos.inicio = ini.toISOString();
    datos.fin = fn ? fn.toISOString() : "";
    return tarea(() => api("ACT_GUARDAR", datos), { mensajeOk: a ? "Actividad actualizada." : "Actividad programada." }).then(trasActividad);
  }, { textoBoton: a ? "Guardar" : "Programar", tituloProgramacion: a ? "Editar actividad" : "Programar actividad" });
  conectarAlcance($("#dlgBody"),{restringido:a?.vinculosRestringidos===true});
}

// ── Diálogos ─────────────────────────────────────────────────
let alEnviar = null;
function dialogo(html, enviar, { textoBoton = "Guardar", clase = "pri", textoCerrar = "Cancelar", sinPie = false, tituloProgramacion = "" } = {}) {
  const modal = $("#dlg");
  modal.classList.remove("actividad");
  modal.classList.toggle("programar", Boolean(tituloProgramacion));
  if (tituloProgramacion) modal.setAttribute("aria-labelledby", "aModalTitulo");
  else modal.removeAttribute("aria-labelledby");
  const guardar = textoBoton === "Guardar";
  const accion = enviar ? `<div class="dlg-acts">${tituloProgramacion ? `<h3 id="aModalTitulo">${esc(tituloProgramacion)}</h3>` : ""}<button class="btn ${guardar ? "act-icon save-icon" : clase}" data-dlg="ok" ${guardar ? 'title="Guardar" aria-label="Guardar"' : ""}>${guardar ? iconoGuardar : textoBoton === "Guardar y marcar cumplida" ? iconoGuardar + "<span>Cumplir</span>" : esc(textoBoton)}</button></div>` : "";
  $("#dlgBody").innerHTML = sinPie ? html : `${accion}${html}`;
  if (guardar && enviar) vigilarGuardado($("#dlgBody"), $('#dlgBody [data-dlg="ok"]'));
  alEnviar = enviar;
  if (!$("#dlg").open) $("#dlg").showModal();
  $("#dlgBody").scrollTop = 0;
}
function cerrarDialogo() { if ($("#dlg").open) $("#dlg").close(); $("#dlg").classList.remove("req", "programar"); $("#dlg").removeAttribute("aria-labelledby"); alEnviar = null; }
const reqPorId = id => S.det.checklist.find(x => x.id === id);

async function trasCambio(r) {
  if (!r) return;
  reiniciarReporteHitos();
  cerrarDialogo();
  await abrirProyecto(S.det.proyecto.id, { silencioso: true });
}

function listaHiloSeg(nota){
  if(!nota.tieneHilo || !nota.hiloId)return [];
  return anotacionesSeg().filter(x=>x.hiloId===nota.hiloId).sort((a,b)=>fechaOrden(a.fechaRegistro)-fechaOrden(b.fechaRegistro)||String(a.id).localeCompare(String(b.id)));
}
function filaHiloSeg(s){
  return `<button type="button" class="seg-hilo-fila" data-seg-hilo="${esc(s.id)}"><span class="muted xs">${esc(fechaHora(s.fechaRegistro))} · ${esc(autorSeg(s))}</span><span>${esc(s.nota||"—")}</span></button>`;
}

function adjuntosSeguimientoHTML(nota) {
  if (!S.ctx?.reglas?.cargaSeguimiento) return "";
  const archivos=nota.archivos||[];
  let html='<section class="seg-documentos"><div class="row wrap"><h4>Documentos ('+archivos.length+')</h4>';
  if(nota.puedeAdjuntar && S.ctx?.drive?.conectado)html+='<button type="button" class="btn sm" data-seg-adjuntar="'+esc(nota.id)+'" title="Adjuntar documentos">📎 Adjuntar</button>';
  html+='</div>';
  for(const a of archivos)html+='<div class="file"><span class="ico">📄</span><div><b>'+esc(a.nombreOriginal||a.nombre)+'</b><span class="muted xs">'+esc(tamano(a.tamano))+' · '+esc(fecha(a.fechaCarga))+' · '+esc(a.cargadoPorNombre||"")+'</span><span class="muted xs">'+esc(a.nombre)+'</span></div><div class="row wrap"><button class="btn sm" data-ver="'+esc(a.id)+'">Visualizar</button><button class="btn sm" data-descargar="'+esc(a.id)+'">Descargar</button></div></div>';
  return html+(archivos.length?'':'<p class="muted xs">Sin documentos adjuntos.</p>')+'</section>';
}
function dlgAdjuntarSeg(id){
  const nota=anotacionesSeg().find(s=>s.id===id);
  if(!nota?.puedeAdjuntar||!S.ctx?.reglas?.cargaSeguimiento||!S.ctx?.drive?.conectado){aviso("No es posible adjuntar documentos a este seguimiento.","bad");return;}
  const proyectoId=S.det.proyecto.id,vista=S.modo,max=S.ctx.reglas.maxCargaMB||1024;
  let cola=null,subido=null,procesando=false,confirmados=0;
  dialogo('<h3>Adjuntar documentos</h3><p class="muted sm">Los archivos se guardarán en la carpeta SEGUIMIENTOS del proyecto.</p><label class="f">Documentos · Hasta '+esc(max)+' MB por archivo<input type="file" id="segFiles" multiple></label><div class="upbar" id="segProg" hidden><span></span></div><p id="segCargaEstado" class="muted sm" role="status"></p>',
  async ()=>{
    if(procesando)return;
    const btn=$('#dlgBody [data-dlg="ok"]'),input=$("#segFiles"),prog=$("#segProg"),estado=$("#segCargaEstado");
    if(!cola){
      cola=Array.from(input.files||[]);
      if(!cola.length||cola.some(f=>!f.size||f.size>max*1048576)){cola=null;aviso("Selecciona documentos no vacíos de hasta "+max+" MB por archivo.","bad");return;}
    }
    procesando=true;btn.disabled=true;input.disabled=true;prog.hidden=false;
    ocupado(true,"Cargando documentos de seguimiento…");
    try{
      while(cola.length){
        const f=cola[0];estado.textContent="Cargando "+f.name+" ("+confirmados+" confirmados)";
        if(!subido){
          const prep=await api("SEG_CARGA_PREPARAR",{proyectoId,seguimientoId:id,vista,nombreArchivo:f.name,mimeType:f.type,tamano:f.size});
          const meta=await subirADrive(prep.uploadUrl,f,pct=>{prog.firstElementChild.style.width=pct+"%";});
          subido={driveFileId:meta.id,cargaId:prep.cargaId};
        }
        await api("SEG_CARGA_CONFIRMAR",{proyectoId,seguimientoId:id,vista,...subido});
        subido=null;cola.shift();confirmados++;
      }
      aviso(confirmados+" documento(s) adjuntado(s).");
      await abrirProyecto(proyectoId,{silencioso:true});dlgDetalleSeg(id);
    }catch(e){
      estado.textContent=confirmados+" confirmado(s); "+cola.length+" pendiente(s). "+(e.message||"No se completó la carga.");
      aviso(estado.textContent,"bad");btn.textContent="Reintentar pendientes";btn.disabled=false;
    }finally{procesando=false;ocupado(false);}
  },{textoBoton:"Subir documentos"});
}
function dlgDetalleSeg(id,enHilo=false) {
  const nota = anotacionesSeg().find(s => s.id === id);
  if (!nota) return;
  const hilo=enHilo?listaHiloSeg(nota):[];
  const pos=hilo.findIndex(s=>s.id===id), anteriores=pos>=0?hilo.slice(0,pos):[], posteriores=pos>=0?hilo.slice(pos+1):[];
  const contenido=`<section class="seg-detalle ${enHilo?"seg-hilo-central":""}">
    <h3>Detalle del seguimiento</h3>
    <div class="row wrap">${nota.tieneHilo?`<button type="button" class="btn sm" data-seg-hilo="${esc(id)}" data-seg-simple="${enHilo?"1":"0"}">${enHilo?"Ver sólo registro":"Ver hilo"}</button>`:""}
      ${puedeAnotar()&&consultaNueva()?`<button type="button" class="btn sm pri" data-seg-continuar="${esc(id)}">Continuar hilo</button>`:""}</div>
    <dl class="kv">
      <dt>Fecha y hora</dt><dd>${esc(fechaHora(nota.fechaRegistro))}</dd>
      <dt>Autor</dt><dd>${esc(autorSeg(nota))}</dd>
      <dt>Referencia</dt><dd>${esc(nota.referenciaEtiqueta || "Proyecto en general")}</dd>
      ${nota.actividadEtiqueta ? `<dt>Actividad</dt><dd>${esc(nota.actividadEtiqueta)}</dd>` : ""}
      <dt>Instancias</dt><dd>${esc(instanciasSeg(nota) || "—")}</dd>
      <dt>Consulta</dt><dd>${esc(etiquetaConsultaSeg(nota))}</dd>
      <dt>Bandera</dt><dd>${controlBandera(nota)}</dd>
      ${nota.requiereCumplimiento ? `<dt>Cumplimiento</dt><dd>${esc(estadoSeguimiento(nota))}</dd>` : ""}
    </dl>
    <h4>Anotación</h4><p class="seg-texto">${esc(nota.nota || "—")}</p>
    ${adjuntosSeguimientoHTML(nota)}
  </section>`;
  const html=enHilo?`<section class="seg-hilo"><h3>Hilo de seguimiento</h3>${anteriores.map(filaHiloSeg).join("")}${contenido}${posteriores.map(filaHiloSeg).join("")}</section>`:contenido;
  dialogo(html, nota.tipo==="ANOTACION" && nota.requiereCumplimiento && !nota.fechaCumplimiento && nota.puedeActualizar ? async () => {
    const boton=$('#dlgBody [data-dlg="ok"]');
    if(!boton||boton.disabled)return;
    boton.disabled=true;
    try{
      const r=await tarea(()=>api("SEG_CUMPLIR",{vista:S.modo,proyectoId:S.det.proyecto.id,seguimientoId:id}));
      if(r){await abrirProyecto(S.det.proyecto.id,{silencioso:true});dlgDetalleSeg(id,enHilo);}
    }finally{if(boton.isConnected)boton.disabled=false;}
  }:null,{textoCerrar:"Cerrar",textoBoton:"Marcar cumplido"});
}
function dlgContinuarSeg(id){
  const padre=anotacionesSeg().find(s=>s.id===id);
  if(!padre || !puedeAnotar() || !consultaNueva())return;
  const restringida=padre.visibilidadSeg==="RESTRINGIDA"||(padre.visibilidadSeg==="LEGADO"&&(padre.legadoRestringido||!padre.legadoVisible||!!padre.referenciaId));
  const seleccion=restringida?[...new Set([...idsInstanciasSeg(padre),...(padre.visibilidadSeg==="LEGADO"&&padre.referenciaId&&padre.legadoVisible&&!padre.legadoRestringido?[S.det.checklist.find(x=>x.id===padre.referenciaId)?.instanciaId].filter(Boolean):[])])]:[];
  const p=S.det.proyecto;
  dialogo(`<h3>Continuar hilo</h3><div class="seg-hilo-origen"><span class="muted xs">${esc(fechaHora(padre.fechaRegistro))} · ${esc(autorSeg(padre))}</span><p>${esc(padre.nota)}</p></div>
    <label class="f">Anotación<textarea id="hiloNota" rows="4" maxlength="2000"></textarea></label>
    <label class="f">Referencia<select id="hiloReq"><option value="">Proyecto en general</option>${S.det.checklist.map(x=>`<option value="${esc(x.id)}" ${padre.referenciaId===x.id?"selected":""}>${esc(x.etiqueta)}</option>`).join("")}</select></label>
    ${camposAccionSeguimiento()}${selectorInstanciasSeg("hiloInstancias",seleccion)}${consultaSegHTML("hiloRestringir",restringida)}
    <button class="btn sm" type="button" data-seg-hilo="${esc(id)}">Volver al registro</button>`,
    async()=>{
      const nota=$("#hiloNota").value.trim();if(!nota){aviso("Escribe la anotación.","bad");return;}
      const accion=datosAccionSeguimiento($("#dlgBody"));if(!accion)return;
      const ids=leerInstanciasSeg("hiloInstancias"), consulta=datosConsultaSeg("hiloRestringir");
      if(consulta.restringirConsulta&&!ids.length){aviso("Selecciona las instancias autorizadas.","bad");return;}
      const boton=$('#dlgBody [data-dlg="ok"]');if(!boton||boton.disabled)return;boton.disabled=true;
      try{const r=await tarea(()=>api("ANOTAR",{vista:S.modo,proyectoId:p.id,segPadreId:id,prqId:$("#hiloReq").value,nota,...accion,...consulta,instanciasIds:ids}));
        if(r){await abrirProyecto(p.id,{silencioso:true});dlgDetalleSeg(r.seguimientoId||id,true);}
      }finally{if(boton.isConnected)boton.disabled=false;}
    },{textoBoton:"Registrar"});
}

function dlgBandera(boton) {
  const detalle = S.det;
  if (!detalle) return;
  const id = boton.dataset.segrel;
  const registro = detalle.seguimiento.find(s => s.id === id);
  if (!registro || !puedeCambiarBandera(registro)) return;
  const actual = banderaSeg(registro);
  const admiteAtencion = Object.hasOwn(SEG_BANDERAS, registro.bandera);
  const opciones = Object.entries(SEG_BANDERAS).map(([clave, { nombre, clase }]) => `
    <label class="seg-opcion ${clase}">
      <input type="radio" name="banderaSeguimiento" value="${clave}" ${clave === actual ? "checked" : ""}
        ${clave === "ATENCION" && !admiteAtencion ? "disabled" : ""}>
      ${iconoBandera}<span>${nombre}</span>
    </label>`).join("");
  // Un diálogo separado conserva la ficha del requerimiento y su anotación en edición.
  const modal = document.createElement("dialog");
  modal.setAttribute("aria-label", "Bandera de seguimiento");
  modal.innerHTML = `<form method="dialog" class="seg-dialogo">
    <h3>Bandera de seguimiento</h3>
    <fieldset class="seg-opciones"><legend>Elige un estado</legend>${opciones}</fieldset>
    <p class="seg-error" role="alert" hidden></p>
    <div class="dlg-acts"><button class="btn" value="cancelar">Cancelar</button>
      <button class="btn act-icon save-icon" value="guardar" title="Guardar" aria-label="Guardar">${iconoGuardar}</button></div>
  </form>`;
  const form = modal.querySelector("form");
  const guardar = form.querySelector('[value="guardar"]');
  const refrescarBandera = vigilarGuardado(form, guardar);
  const error = form.querySelector(".seg-error");
  form.addEventListener("submit", async e => {
    if (e.submitter?.value === "cancelar") return;
    e.preventDefault();
    const bandera = form.elements.banderaSeguimiento.value;
    if (!bandera || bandera === actual) { modal.close(); return; }
    if (guardar.disabled) return;
    guardar.disabled = true;
    error.hidden = true;
    const r = await tarea(() => api("SEG_RELEVANCIA", {
      segId: id, bandera, relevante: bandera === "DIFICULTAD", vista: S.modo
    }));
    refrescarBandera();
    if (!r) {
      error.textContent = "No se pudo guardar la bandera. Inténtalo de nuevo.";
      error.hidden = false;
      return;
    }
    if (S.det === detalle) {
      registro.relevante = bandera === "DIFICULTAD";
      if (admiteAtencion) registro.bandera = r.bandera || bandera;
      if (REP_SEG?.aplicados) actualizarFilasConsultaSeg(detalle.proyecto.id, filasReporteSeguimientos(detalle, detalle.proyecto));
      if (boton.isConnected && boton.closest(".req-seg, .seg-detalle")) boton.outerHTML = controlBandera(registro);
      pintarSegTabla();
      pintarReqTabla();
    }
    modal.close();
    document.querySelector(`[data-segrel="${CSS.escape(id)}"]:is(.req-seg *, .seg-detalle *, #segTabla *)`)?.focus({ preventScroll: true });
  });
  modal.addEventListener("close", () => modal.remove(), { once: true });
  document.body.append(modal);
  modal.showModal();
}

async function validarReq(id, boton) {
  if (boton.disabled) return;
  const nota = ($("#rqNota")?.value || "").trim();
  const visibleCliente = $("#rqVis")?.checked === true;
  boton.disabled = true;
  boton.setAttribute("aria-busy", "true");
  try {
    const r = await tarea(() => api("REQ_ESTADO", { prqId: id, estado: "VALIDADO", nota, visibleCliente }));
    if (r) await trasCambio(r);
  } finally {
    if (boton.isConnected) { boton.disabled = false; boton.removeAttribute("aria-busy"); }
  }
}

function dlgEstado(id, estado) {
  const x = reqPorId(id);
  const obligatoria = ["OBSERVADO", "NO_APLICA"].includes(estado);
  const textos = {
    SOLICITADO: "Confirma que ya solicitaste este requerimiento a la instancia.",
    OBSERVADO: "Describe lo que falta o se debe corregir. La observación será visible para la instancia.",
    NO_APLICA: AYUDA_NO_APLICA,
    PENDIENTE: "El requerimiento vuelve a contar para el avance."
  };
  dialogo(`<h3>${esc(x.etiqueta)}</h3><p class="muted sm">${esc(textos[estado] || "")}</p>
    <label class="f">${estado === "NO_APLICA" ? "Motivo (obligatorio)" : obligatoria ? "Anotación (obligatoria)" : "Anotación (opcional)"}<textarea id="dNota" rows="3"></textarea></label>
    ${!obligatoria ? `<label class="check"><input type="checkbox" id="dVis" checked> Visible para la instancia</label>` : ""}`,
  () => tarea(() => api("REQ_ESTADO", { prqId: id, estado, nota: $("#dNota").value, visibleCliente: $("#dVis")?.checked === true })).then(trasCambio),
  { textoBoton: ACCION[estado]?.t || "Guardar", clase: ACCION[estado]?.c === "bad" ? "bad" : "pri" });
}

const instanciasActivas = () => (S.ctx?.instancias || []).filter(i => i.activo !== false);
const etiquetaIns = i => i.siglas ? `${i.siglas} · ${i.nombre}` : (i.nombre || "");
const opcionesIns = (sel, vacio) => (vacio ? `<option value="">${esc(vacio)}</option>` : "") +
  instanciasActivas().map(i => `<option value="${esc(i.id)}" ${i.id === sel ? "selected" : ""}>${esc(etiquetaIns(i))}</option>`).join("");

function dlgEditar(id) {
  const x = reqPorId(id);
  const cat1 = x.categoria === 1;
  const validado = x.estado === "VALIDADO";
  const bloqueado = cat1 || validado;
  const aviso = cat1 ? "Los requerimientos de categoría 1 los administra el administrador." : validado ? "El requerimiento ya está validado. Márcalo como Observado para corregirlo." : "";
  const dis = bloqueado ? "disabled" : "";
  dialogo(`<h3>Editar requerimiento</h3><p class="muted">${esc(x.etiqueta)}</p>
    ${aviso ? `<p class="sm t-bad">${esc(aviso)}</p>` : ""}
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <label class="f">Resp. de cumplimiento<select id="dResp" ${dis}>${opcionesIns(x.instanciaId)}</select></label>
      <label class="f">Instancia solicitante<select id="dSol" ${dis}>${opcionesIns(x.instanciaSolicitanteId)}</select></label>
      <label class="f">Fecha compromiso (obligatoria)<input type="date" id="dFecha" ${dis} value="${isoDia(x.fechaCompromiso)}"></label>
      <label class="f">Categoría<select id="dCat" ${dis}><option value="2" ${x.categoria === 2 ? "selected" : ""}>2 · Instancia intermedia</option><option value="3" ${x.categoria === 3 ? "selected" : ""}>3 · Instancia gestora</option></select></label>
    </div>
    ${!bloqueado?selectorInstanciasSeg("reqRefs",x.instanciasVinculadasIds||[]):""}
    ${!bloqueado?consultaSegHTML("reqRestringir",x.restringirConsultaReq):""}
    <p class="sm t-bad" id="dErr"></p>`,
  bloqueado ? null : () => {
    const f = $("#dFecha").value;
    if (!f) { $("#dErr").textContent = "La fecha compromiso es obligatoria."; return Promise.resolve(); }
    const cambios = {};
    if (f !== isoDia(x.fechaCompromiso)) cambios.fechaCompromiso = f;
    if ($("#dResp").value !== x.instanciaId) cambios.instanciaId = $("#dResp").value;
    if ($("#dSol").value !== x.instanciaSolicitanteId) cambios.instanciaSolicitanteId = $("#dSol").value;
    if (Number($("#dCat").value) !== x.categoria) cambios.categoria = Number($("#dCat").value);
    const refs=leerInstanciasSeg("reqRefs");
    if(JSON.stringify(refs.slice().sort())!==JSON.stringify((x.instanciasVinculadasIds||[]).slice().sort()))cambios.instanciasVinculadasIds=refs;
    if($("#reqRestringir").checked!==Boolean(x.restringirConsultaReq))cambios.restringirConsultaReq=$("#reqRestringir").checked;
    if (!Object.keys(cambios).length) return Promise.resolve();
    return tarea(() => api("REQ_EDITAR", { prqId: id, ...cambios })).then(trasCambio);
  });
}

function dlgNuevoReq() {
  const tipos = (S.ctx?.catalogos?.tiposDocumento || []).filter(x => x.activo !== false);
  dialogo(`<h3>Agregar requerimiento</h3>
    <p class="muted sm">Se agrega como extraordinario a la parrilla de este proyecto. Solo categoría 2 o 3.</p>
    <label class="f">Nombre<input id="nNom" maxlength="160"></label>
    <label class="f">Descripción<textarea id="nDes" rows="2" maxlength="1000"></textarea></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      <label class="f">Tipo de acreditación<select id="nTipo"><option value="">— Sin especificar —</option>${tipos.map(t => `<option value="${esc(t.clave)}">${esc(t.etiqueta)}</option>`).join("")}</select></label>
      <label class="f">Categoría<select id="nCat"><option value="2">2 · Instancia intermedia</option><option value="3" selected>3 · Instancia gestora</option></select></label>
      <label class="f">Resp. de cumplimiento<select id="nResp">${opcionesIns("", "— Elige —")}</select></label>
      <label class="f">Instancia solicitante<select id="nSol">${opcionesIns("", "— Elige —")}</select></label>
      <label class="f">Fecha compromiso<input type="date" id="nFecha"></label>
    </div>
    ${selectorInstanciasSeg("newReqRefs")}
    ${consultaSegHTML("newReqRestringir")}
    <p class="sm t-bad" id="dErr"></p>`,
  () => {
    const v = { etiqueta: $("#nNom").value.trim(), descripcion: $("#nDes").value, tipoDocumentoClave: $("#nTipo").value, categoria: Number($("#nCat").value), instanciaId: $("#nResp").value, instanciaSolicitanteId: $("#nSol").value, fechaCompromiso: $("#nFecha").value,instanciasVinculadasIds:leerInstanciasSeg("newReqRefs"),restringirConsultaReq:$("#newReqRestringir").checked };
    if (!v.etiqueta) { $("#dErr").textContent = "Escribe el nombre del requerimiento."; return Promise.resolve(); }
    if (!v.instanciaId || !v.instanciaSolicitanteId || !v.fechaCompromiso) { $("#dErr").textContent = "Elige las dos instancias y la fecha compromiso."; return Promise.resolve(); }
    return tarea(() => api("REQ_NUEVO", { proyectoId: S.det.proyecto.id, ...v })).then(trasCambio);
  }, { textoBoton: "Agregar" });
}

function dlgAnotar(id) {
  const x = reqPorId(id);
  dialogo(`<h3>Anotar</h3><p class="muted">${esc(x.etiqueta)}</p>
    <label class="f">Anotación<textarea id="dNota" rows="4"></textarea></label>
    ${camposAccionSeguimiento()}
    ${selectorInstanciasSeg("dInstancias")}
    ${consultaSegHTML("dVis")}`,
  () => {
    const accion = datosAccionSeguimiento($("#dlgBody"));
    if (!accion) return;
    return tarea(() => api("ANOTAR", { vista: S.modo, proyectoId: S.det.proyecto.id, prqId: id, nota: $("#dNota").value, ...accion, instanciasIds: leerInstanciasSeg("dInstancias"), ...datosConsultaSeg("dVis") })).then(trasCambio);
  },
  { textoBoton: "Registrar" });
}

function dlgSubir(id) {
  const x = reqPorId(id);
  if (!S.ctx.drive?.conectado) { aviso("El Drive de la EO no está conectado. Pide al administrador principal que lo conecte en el panel.", "bad"); return; }
  const max = S.ctx.reglas?.maxCargaMB || 1024;
  const limite = max >= 1024 ? `${max / 1024} GB` : `${max} MB`;
  const nombreIns = ins(x.instanciaId)?.nombre || "la instancia";
  dialogo(`<h3>Subir documento</h3><p class="muted">${esc(x.etiqueta)}</p>
    <label class="f">Archivo · Cualquier formato · Máximo ${limite}<input type="file" id="dFile"></label>
    <label class="check"><input type="checkbox" id="dNom"> La instancia lo entregó por otro medio: registrarlo en nombre de ${esc(nombreIns)}</label>
    <label class="f" id="dMedioBox" hidden>Medio de recepción<select id="dMedio">${Object.entries(MEDIOS).map(([k, t]) => `<option value="${k}">${t}</option>`).join("")}</select></label>
    <label class="f">Anotación (opcional)<textarea id="dNota" rows="2"></textarea></label>
    <div class="upbar" id="dProg" hidden><span></span></div>
    <p class="muted xs">El archivo se guarda en la carpeta de Drive configurada para el proyecto. Recibe un nombre con folio de proyecto, requerimiento y consecutivo. Se conservan todos los documentos; el requerimiento queda Entregado, pendiente de validación.</p>`,
  async () => {
    const f = $("#dFile").files?.[0];
    if (!f) { aviso("Elige un archivo.", "bad"); return; }
    if (!f.size) { aviso("El archivo está vacío.", "bad"); return; }
    if (f.size > max * 1048576) { aviso(`El archivo supera ${limite}.`, "bad"); return; }
    const enNombreDe = $("#dNom").checked;
    const medio = $("#dMedio").value;
    const nota = $("#dNota").value;
    const btn = /** @type {HTMLButtonElement} */ (document.querySelector('[data-dlg="ok"]'));
    btn.disabled = true;
    const prog = $("#dProg");
    prog.hidden = false;
    try {
      // Si el archivo ya llegó a Drive y sólo falló el registro, se reintenta sólo el registro.
      if (!subido || subido.archivo !== f) {
        const prep = await api("CARGA_PREPARAR", { prqId: id, nombreArchivo: f.name, mimeType: f.type, tamano: f.size });
        const meta = await subirADrive(prep.uploadUrl, f, pct => { prog.firstElementChild.style.width = pct + "%"; });
        subido = { archivo: f, driveFileId: meta.id, cargaId: prep.cargaId };
      }
      const r = await api("CARGA_CONFIRMAR", { prqId: id, driveFileId: subido.driveFileId, cargaId: subido.cargaId, enNombreDe, medio, nota });
      subido = null;
      aviso(r.mensaje || "Documento cargado.");
      await trasCambio(r);
    } catch (e) {
      aviso(e?.message || "No fue posible subir el documento.", "bad");
      btn.disabled = false;
      if (!subido) prog.hidden = true;
      if (subido) btn.textContent = "Reintentar registro";
    }
  }, { textoBoton: "Subir" });
  let subido = null;
}

async function consultarArchivo(id, accion) {
  const ventana = accion === 'visualizar' ? window.open('about:blank', '_blank') : null;
  if (ventana) { ventana.opener = null; ventana.document.body.textContent = 'Preparando documento…'; }
  try {
    const r = await prepararDocumento(id, S.modo, accion);
    if (r.sinVista) {
      ventana?.close();
      dialogo(`<h3>Sin vista previa</h3><p class="muted">Este formato requiere una aplicación compatible. Puedes descargarlo.</p><button class="btn pri" data-descargar="${esc(id)}">Descargar</button>`, null);
      return;
    }
    if (accion === 'visualizar') {
      if (ventana) ventana.location.replace(r.url);
      else dialogo(`<h3>Documento listo</h3><p class="muted xs">La visualización depende del formato y del dispositivo.</p><a class="btn pri" href="${esc(r.url)}" target="_blank" rel="noopener">Abrir visor</a>`, null);
    } else {
      if (r.tamano <= 16 * 1024 * 1024) {
        const respuesta = await fetch(r.url, { cache: 'no-store' });
        if (!respuesta.ok) throw new Error(await respuesta.text() || 'No se pudo descargar el documento.');
        const url = URL.createObjectURL(await respuesta.blob());
        const a = document.createElement('a'); a.href = url; a.download = r.nombre;
        const contenedor = document.querySelector('dialog[open] #dlgBody') || document.body;
        contenedor.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } else {
        const frame = document.createElement('iframe'); frame.hidden = true; frame.title = 'Descarga de documento'; frame.src = r.url; document.body.appendChild(frame);
      }
      aviso('Descarga iniciada. Algunos formatos requieren una aplicación compatible.');
    }
  } catch (error) { ventana?.close(); aviso(error.message || 'No se pudo consultar el documento.', 'bad'); }
}

// ── Eventos ──────────────────────────────────────────────────
document.addEventListener("click", e => {
  const filtroAmbito = $("[data-filtro-ambito][open]");
  if (filtroAmbito && !filtroAmbito.contains(e.target)) filtroAmbito.open = false;
  const filtroSeg = $("#reporteSeguimientos [data-filtro-seg][open]");
  if (filtroSeg && !filtroSeg.contains(e.target)) filtroSeg.open = false;
  const ordenar = e.target.closest("[data-tabla-orden]");
  if (ordenar) {
    const { tablaOrden: tipo, columna } = ordenar.dataset;
    const tabla = TABLAS[tipo];
    tabla.sentido = tabla.columna === columna ? -tabla.sentido : 1;
    tabla.columna = columna;
    pintarTabla(tipo);
    $(`[data-tabla-orden="${tipo}"][data-columna="${columna}"]`)?.focus({ preventScroll: true });
    return;
  }
  const fila = e.target.closest("tr[data-rq]");
  if (fila && !e.target.closest("button, select, input, label, a, .rt-casilla")) { dlgDetalleReq(fila.dataset.rq); return; }
  if (e.target.closest("[data-rcols]")) { const r = $("#rcols"); if (r) r.hidden = !r.hidden; return; }
  const filtroBandera = e.target.closest("[data-filtro-bandera]");
  document.querySelectorAll("[data-filtro-bandera][open]").forEach(filtro => {
    if (filtro !== filtroBandera) filtro.open = false;
  });
  const opcionBandera = e.target.closest("[data-seg-filtro]");
  if (opcionBandera && filtroBandera) {
    const clave = opcionBandera.dataset.segFiltro;
    const esChecklist = filtroBandera.dataset.filtroBandera === "requerimientos";
    if (esChecklist) S.reqF.bandera = clave;
    else S.segBandera = clave;
    filtroBandera.querySelector(".seg-filtro-valor").innerHTML = etiquetaFiltroBandera(clave);
    filtroBandera.querySelectorAll("[data-seg-filtro]").forEach(b => b.setAttribute("aria-pressed", String(b === opcionBandera)));
    filtroBandera.open = false;
    filtroBandera.querySelector("summary").focus();
    if (esChecklist) pintarReqTabla();
    else pintarSegTabla();
    return;
  }
  const linkSeg=e.target.closest("[data-seg-report]");
  if(linkSeg){S.tab="seguimiento";location.hash=`#/p/${encodeURIComponent(linkSeg.dataset.segProyecto)}?seg=${encodeURIComponent(linkSeg.dataset.segReport)}&hilo=${linkSeg.dataset.segHiloModo||"0"}`;return;}
  const hilo=e.target.closest("[data-seg-hilo]");if(hilo){dlgDetalleSeg(hilo.dataset.segHilo,hilo.dataset.segSimple!=="1");return;}
  const adjuntar=e.target.closest("[data-seg-adjuntar]");if(adjuntar){dlgAdjuntarSeg(adjuntar.dataset.segAdjuntar);return;}
  const continuar=e.target.closest("[data-seg-continuar]");if(continuar){dlgContinuarSeg(continuar.dataset.segContinuar);return;}
  const sr = e.target.closest("[data-segrel]");
  if (sr) { dlgBandera(sr); return; }
  const filaNota = e.target.closest("tr[data-segdetalle]");
  if (filaNota && !e.target.closest("button, a, .rt-casilla")) { dlgDetalleSeg(filaNota.dataset.segdetalle); return; }
  if (e.target.closest("[data-segx]")) { S.segQ = ""; const q = $("#segQ"); if (q) { q.value = ""; q.focus(); } const x = document.querySelector("[data-segx]"); if (x) x.hidden = true; pintarSegTabla(); return; }
  if (e.target.closest("[data-scols]")) { const r = $("#scols"); if (r) r.hidden = !r.hidden; return; }
  const sx = e.target.closest("[data-sexp]"); if (sx) { exportarSeg(sx.dataset.sexp); return; }
  if (e.target.closest("[data-hitos-actualizar]")) { reiniciarReporteHitos(); pintarTarjetas(); return; }
  const proVista = e.target.closest("[data-pro-vista]");
  if (proVista) {
    configuracionPro.modo = proVista.dataset.proVista;
    pintarLista();
    $('[data-pro-vista][aria-pressed="true"]')?.focus({ preventScroll: true });
    return;
  }
  const proColumnas = e.target.closest("[data-pro-columnas]");
  if (proColumnas) {
    const panel = $("#proColumnas");
    panel.hidden = !panel.hidden;
    proColumnas.setAttribute("aria-expanded", String(!panel.hidden));
    return;
  }
  const mover = e.target.closest("[data-pro-mover]");
  if (mover) {
    const { proMover, paso } = mover.dataset, columnas = configuracionPro.columnas;
    const origen = columnas.findIndex(c => c.id === proMover), destino = origen + Number(paso);
    if (destino < 0 || destino >= columnas.length) return;
    [columnas[origen], columnas[destino]] = [columnas[destino], columnas[origen]];
    $("#proColumnas ul").innerHTML = selectorColumnasPro();
    ($(`[data-pro-mover="${proMover}"][data-paso="${paso}"]:enabled`) || $(`[data-pro-mover="${proMover}"]:enabled`))?.focus();
    pintarTarjetas();
    return;
  }
  if (e.target.closest("[data-pro-limpiar]")) {
    const buscar = $("#fBuscar");
    buscar.value = "";
    buscar.dispatchEvent(new Event("input", { bubbles: true }));
    buscar.focus();
    return;
  }
  const filaProyecto = e.target.closest("[data-pro-fila]");
  if (filaProyecto && !e.target.closest("button, input, label, a, .rt-casilla")) {
    filaProyecto.querySelector("[data-pry]")?.click();
    return;
  }
  const px = e.target.closest("[data-proexp]"); if (px) { exportarProyectos(px.dataset.proexp, px); return; }
  const rx = e.target.closest("[data-rexp]"); if (rx) { exportarReq(rx.dataset.rexp); return; }
  const t = e.target.closest("button, a");
  if (!t || !t.closest("#accountMenu, #account, #navOptions")) cerrarMenu();
  if (!t) return;
  const d = t.dataset;
  if (d.inicioSegReintentar !== undefined) { cargarResumenInicioSeg(); return; }
  if (d.inicioCerrar !== undefined) { cerrarConsultaInicio(); return; }
  if (t.closest(".inicio-resumen-menu") && criterioInicio(t)) { abrirConsultaInicio(t); return; }
  if (t.id === "btnLogin" || t.id === "btnLoginTop") { startLogin(); return; }
  if (d.plan) { dialogo(detallePlan(d.plan), null, { textoCerrar: "Cerrar" }); return; }
  if (t.id === "btnRetry") { iniciar(); return; }
  if (t.id === "installButton") { instalar(); return; }
  if (t.id === "account" || t.id === "navOptions") { alternarMenu(t); return; }
  if (t.id === "closeOptions") { cerrarMenu(true); return; }
  if (d.menu === "logout") { logout(); return; }
  if (d.menu === "privacidad" || d.menu === "condiciones") { cerrarMenu(); dialogo(documentoLegal(d.menu), null, { textoCerrar: "Cerrar" }); return; }
  if (d.menu === "refresh") { actualizar(); return; }
  if (d.menu === "perfil") { dlgPerfil(); return; }
  if (d.menu === "panel") { abrirPanel(); return; }
  if (d.modo) { cambiarModo(d.modo); return; }
  if (d.bien === "panel") { abrirPanel(); return; }
  if (d.bien) { location.hash = d.bien; return; }
  if (d.actividad) { e.preventDefault(); dlgActividad(d.actividad, d.actividadInicio || d.prgFecha); return; }
  if (d.programarFecha) { dlgProgramar(null, "", d.programarFecha); return; }
  if ("programar" in d) { cerrarDialogo(); dlgProgramar(null, d.programar || ""); return; }
  if (d.actAccion) { accionActividad(d.actAccion, d.actId, d.actInicio); return; }
  if (d.foto) { const i = $("#pFoto"); if (d.foto === "camara") i.setAttribute("capture", "user"); else i.removeAttribute("capture"); i.click(); return; }
  if (d.regnota) { anotarReq(d.regnota); return; }
  if (d.dlg === "cerrar") { cerrarDialogo(); return; }
  if (d.dlg === "ok") { alEnviar && alEnviar(); return; }
  if (d.proestatus) {
    Object.assign(S, { estatus: d.proestatus, resumen: "proyectos", q: "", tipo: "" });
    pintarLista();
    return;
  }
  if (d.resumen) {
    S.resumen = d.resumen;
    if (d.resumen === "proyectos") { S.estatus = "TODOS"; if ($("#fEstatus")) $("#fEstatus").value = "TODOS"; }
    document.querySelectorAll(".kpis .kpi").forEach(b => b.setAttribute("aria-pressed", String(b === t)));
    pintarTarjetas();
    return;
  }
  if (d.pry) { S.tab = "checklist"; S.filtroReq = "TODOS"; location.hash = `#/p/${d.pry}`; return; }
  if (d.hito && S.det?.puedeMarcarHitos) {
    const proyectoId = S.det.proyecto.id;
    const linea = t.closest(".hitos-desplazable");
    t.disabled = true;
    tarea(() => api("HITO_MARCA", { proyectoId, hitoId: d.hito, valor: d.on === "1", solicitudId: crypto.randomUUID() }))
      .then(async r => {
        if (!r || S.det?.proyecto?.id !== proyectoId || !linea.isConnected) return;
        const scroll = linea.scrollLeft;
        await trasCambio(r);
        if (S.det?.proyecto?.id !== proyectoId) return;
        const actual = $(".hitos-desplazable");
        if (actual) actual.scrollLeft = scroll;
        actual?.querySelector(`[data-hito="${CSS.escape(d.hito)}"]`)?.focus({ preventScroll: true });
      })
      .finally(() => { t.disabled = false; });
    return;
  }
  if (d.tab) { S.tab = d.tab; pintarProyecto(); return; }
  if (d.indmin !== undefined) { S.indMin = d.indmin === "1"; pintarProyecto(); return; }
  if (d.estado) { if (d.estado === "VALIDADO") validarReq(d.req, t); else dlgEstado(d.req, d.estado); return; }
  if (d.espera !== undefined) { tarea(() => api("REQ_ESPERA_DOC", { prqId: d.req, espera: d.espera === "1" })).then(trasCambio); return; }
  if (d.editar) { dlgEditar(d.editar); return; }
  if ("nuevoreq" in d) { dlgNuevoReq(); return; }
  if (d.anotar) { dlgAnotar(d.anotar); return; }
  if (d.subir) { dlgSubir(d.subir); return; }
  if (d.ver) { consultarArchivo(d.ver, "visualizar"); return; }
  if (d.descargar) { consultarArchivo(d.descargar, "descargar"); return; }
  if (d.act === "plegarSeguimiento") {
    const campos = $("#segCampos");
    campos.hidden = !campos.hidden;
    $("#segNuevo .seg-plegar").setAttribute("aria-expanded", String(!campos.hidden));
    return;
  }
  if (d.act === "anotarGeneral") {
    const guardar = $("#segGuardar");
    const nota = $("#segNota").value.trim();
    if (guardar.disabled || !nota) return;
    const adjuntarAlGuardar=d.adjuntarAlGuardar==="1";
    const actividadId = $("#segAct")?.value || "";
    const cumpleActividad = rolApp() !== "CLIENTE" && !!$("#segAct")?.selectedOptions[0]?.dataset.cumplible && $("#segCumple").checked;
    const accion = datosAccionSeguimiento($("#segNuevo"));
    if (!accion) return;
    if(adjuntarAlGuardar && cumpleActividad){aviso("Guarda el seguimiento sin cerrar la actividad para poder adjuntar documentos.","bad");return;}
    if (cumpleActividad && accion.requiereCumplimiento) { aviso("Registra la acción por separado del cierre de la actividad.", "bad"); return; }
    const datos = { vista: S.modo, proyectoId: S.det.proyecto.id, prqId: $("#segReq").value, nota, ...accion,
      instanciasIds: leerInstanciasSeg("segInstancias"), actividadId, cumpleActividad,
      ...datosConsultaSeg("segVis") };
    guardar.dataset.guardando = "true";
    guardar.disabled = true;
    tarea(() => api("ANOTAR", datos))
      .then(async r => { if (r && cumpleActividad) await recargarActividades(); await trasCambio(r); if(r?.seguimientoId&&adjuntarAlGuardar)dlgAdjuntarSeg(r.seguimientoId); })
      .finally(() => {
        if (!guardar.isConnected) return;
        delete guardar.dataset.guardando;
        $("#segNota").dispatchEvent(new Event("input", { bubbles: true }));
      });
  }
});
document.addEventListener("change", e => {
  const control = e.target;
  if (control.matches("[data-seg-requiere], [data-seg-fijar]")) {
    const campos = control.closest("[data-seg-accion]");
    const requiere = campos.querySelector("[data-seg-requiere]").checked;
    const fijar = campos.querySelector("[data-seg-fijar]");
    const fecha = campos.querySelector("[data-seg-compromiso]");
    if (!requiere) fijar.checked = false;
    campos.querySelector("[data-seg-plazo]").hidden = !requiere;
    campos.querySelector("[data-seg-fecha]").hidden = !fijar.checked;
    fecha.required = fijar.checked;
    if (!fijar.checked) fecha.value = "";
  }
  const { tablaVista, tablaFila, tablaTodas } = control.dataset;
  if (tablaVista) {
    TABLAS[tablaVista].vista = control.value;
    pintarTabla(tablaVista);
    return;
  }
  const tipo = tablaFila || tablaTodas;
  if (tipo) {
    const contenedor = $(`#${tipo}Tabla`);
    const { ids, vista } = TABLAS[tipo];
    const filas = tablaTodas ? contenedor.querySelectorAll("[data-tabla-fila]") : [control];
    for (const fila of filas) {
      fila.checked = control.checked;
      if (fila.checked) ids.add(fila.value);
      else ids.delete(fila.value);
    }
    if (vista) {
      pintarTabla(tipo);
      $(`[data-tabla-vista="${tipo}"]`)?.focus({ preventScroll: true });
    } else {
      actualizarCasillaCabecera(contenedor);
      if (tipo === "pro" || tipo === "reporteSeg") {
        for (const fila of filas) fila.closest("tr").classList.toggle("sel", fila.checked);
        if (tipo === "pro") actualizarAlcancePro();
        else TABLAS[tipo].actualizarExportacion();
      }
    }
    return;
  }
  if (control.dataset.proCol) {
    const id = control.dataset.proCol, visibles = configuracionPro.visibles;
    if (control.checked) visibles.add(id);
    else visibles.delete(id);
    if (TABLAS.pro.columna === id && !control.checked) TABLAS.pro.columna = "";
    $("#proColumnas").querySelectorAll("[data-pro-col]").forEach(x => x.disabled = x.checked && visibles.size === 1);
    pintarTarjetas();
    return;
  }
  if(control.id==="segInstFiltro"){S.segInst=control.value;pintarSegTabla();return;}
  if (control.id === "filtroReqRapido") { S.filtroReq = control.value; pintarReqTabla(); return; }
  if (e.target.dataset && e.target.dataset.scol) {
    const on = new Set(S.segCols), id = e.target.dataset.scol;
    e.target.checked ? on.add(id) : on.delete(id);
    S.segCols = SEG_COLS.map(c => c.id).filter(x => on.has(x));
    pintarSegTabla(); return;
  }
  if (e.target.dataset.rf) { S.reqF[e.target.dataset.rf] = e.target.value; pintarReqTabla(); return; }
  if (e.target.dataset.rcol) {
    const on = new Set(S.reqCols), id = e.target.dataset.rcol;
    e.target.checked ? on.add(id) : on.delete(id);
    S.reqCols = COLS_REQ.map(c => c.id).filter(x => on.has(x));
    pintarReqTabla(); return;
  }
  if (e.target.id === "dNom") $("#dMedioBox").hidden = !e.target.checked;
  if (e.target.id === "segReq" && $("#segVisTxt")) $("#segVisTxt").textContent = etiquetaVisible(e.target.value);
  if (e.target.id === "segAct") $("#segCumpleBox").hidden = !e.target.selectedOptions[0]?.dataset.cumplible;
  if (e.target.id === "aTodo") { $("#aHoraIni").disabled = $("#aHoraFin").disabled = e.target.checked; }
  if (e.target.id === "fEstatus") {
    S.estatus = e.target.value;
    pintarTarjetas();
  }
  if (e.target.id === "fAlcanceProyecto") { filtroAlcanceProyecto=e.target.value; pintarTarjetas(); return; }
  if (e.target.id === "fTipo") { S.tipo = e.target.value; pintarTarjetas(); }
  if (e.target.id === "pFoto") { const f = e.target.files?.[0]; if (f) pintarAvatar($("#pAvatar"), URL.createObjectURL(f), ""); }
});
document.addEventListener("input", e => {
  if (e.target.id === "reqQ") { S.reqQ = e.target.value; pintarReqTabla(); }
  if (e.target.id === "segQ") { S.segQ = e.target.value; const x = document.querySelector("[data-segx]"); if (x) x.hidden = !S.segQ; pintarSegTabla(); }
  if (e.target.id === "fBuscar") { S.q = e.target.value; $("[data-pro-limpiar]").hidden = !S.q; pintarTarjetas(); }
});
document.addEventListener("keydown", e => {
  if (e.target.matches("tr[data-segdetalle]") && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    if (!e.repeat) dlgDetalleSeg(e.target.dataset.segdetalle);
    return;
  }
  if (e.key !== "Escape") return;
  const filtro = e.target.closest?.("[data-filtro-bandera][open], [data-filtro-ambito][open]");
  if (filtro) {
    e.preventDefault();
    filtro.open = false;
    filtro.querySelector("summary").focus();
    return;
  }
  cerrarMenu(true);
});
$("#dlg").addEventListener("cancel",e=>{if($("#minutaDocs")?.dataset.cargando)e.preventDefault();});
$("#dlg").addEventListener("close", () => { alEnviar = null; $("#dlgBody video")?.pause(); });

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
}

iniciar().finally(() => window.dispatchEvent(new Event("gestion:ready")));
