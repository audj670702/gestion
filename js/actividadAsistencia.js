const marca = "GESTION-ASISTENCIA-v1 ";
const esc = valor => String(valor ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const limpiar = valor => String(valor ?? "").trim();
const clave = valor => limpiar(valor).toLocaleLowerCase("es-MX");

function leerBloque(bloque) {
  const texto = (bloque.fragmentos || []).map(f => f.texto).join("");
  if (!texto.startsWith(marca)) return null;
  try {
    const fila = JSON.parse(texto.slice(marca.length));
    if (fila && typeof fila.id === "string" && typeof fila.nombre === "string"
      && typeof fila.presente === "boolean" && typeof fila.adicional === "boolean") return fila;
  } catch {
    return null;
  }
  return null;
}

// La minuta acepta bloques de texto. Cada fila conserva su identidad y el nombre
// que tenía al capturarla sin cambiar el contrato de guardado de la actividad.
export function separarAsistencia(minuta) {
  const filas = [];
  const bloques = [];
  for (const bloque of minuta?.bloques || []) {
    const fila = leerBloque(bloque);
    if (fila) filas.push(fila);
    else bloques.push(bloque);
  }
  return { filas, bloques };
}

function convocados(actividad) {
  const lista = new Map();
  for (const persona of actividad?.participantes || []) {
    const nombre = limpiar(persona.nombre);
    if (!nombre) continue;
    const id = limpiar(persona.id || persona.usrId) || "nombre:" + clave(nombre);
    lista.set(id, { id, nombre, presente: false, adicional: false });
  }
  return [...lista.values()];
}

function filasActividad(actividad, minuta, cerrada) {
  const { filas } = separarAsistencia(minuta);
  if (cerrada && filas.length) return filas;
  const previas = new Map(filas.map(f => [f.id, f]));
  const base = convocados(actividad);
  const ids = new Set(base.map(f => f.id));
  return [
    ...base.map(f => ({ ...f, presente: previas.get(f.id)?.presente === true })),
    ...filas.filter(f => !ids.has(f.id) && (f.adicional || f.presente))
      .map(f => ({ ...f, adicional: true }))
  ];
}

export function estadoAsistencia(fila, cerrada, registrada) {
  if (fila.presente) return fila.adicional ? "Asistente adicional" : "Asistió";
  return cerrada && registrada ? "No asistió" : "Por confirmar";
}

export function resumenAsistencia(filas) {
  const convocados = filas.filter(f => !f.adicional);
  const presentes = convocados.filter(f => f.presente).length;
  const extras = filas.filter(f => f.adicional && f.presente).length;
  return `${presentes} de ${convocados.length} convocados asistieron · ${extras} adicionales · ${presentes + extras} presentes`;
}

export function asistenciaExportable(actividad, cerrada) {
  const registrada = separarAsistencia(actividad.minuta).filas.length > 0;
  if (!registrada) return null;
  return filasActividad(actividad, actividad.minuta, cerrada);
}

export function conectarAsistencia(root, actividad, minuta, { editable, cerrada = false, usuarios = [] }) {
  const panel = root.querySelector("[data-am-asistencia]");
  if (!panel) return;
  let filas = filasActividad(actividad, minuta, cerrada);
  const guardadas = separarAsistencia(minuta).filas;
  let registrada = guardadas.length > 0;
  let modificada = false;
  const lista = panel.querySelector("[data-am-lista]");
  const formulario = panel.querySelector("[data-am-adicional]");
  const pintar = () => {
    panel.querySelector("[data-am-resumen]").textContent = registrada
      ? resumenAsistencia(filas) : filas.length ? `${filas.length} convocados · Sin registrar` : "Sin convocados";
    lista.innerHTML = filas.map((f, i) => `<li>
      ${editable && !f.adicional ? `<label><input type="checkbox" data-am-presente="${i}" ${f.presente ? "checked" : ""}> ${esc(f.nombre)}</label>` : `<span>${esc(f.nombre)}</span>`}
      ${f.detalle ? `<small>${esc(f.detalle)}</small>` : ""}
      <small>${estadoAsistencia(f, cerrada, registrada)}</small>
      ${editable && f.adicional ? `<button class="btn ghost sm" type="button" data-am-quitar="${i}" aria-label="Quitar a ${esc(f.nombre)}">×</button>` : ""}
    </li>`).join("");
  };
  const cambio = () => {
    registrada = true;
    modificada = true;
    pintar();
    panel.dispatchEvent(new Event("input", { bubbles: true }));
  };
  panel.asistenciaMinuta = (bloques, cerrar) => {
    const datos = modificada || (cerrar && registrada) ? filas : guardadas;
    const documento = [...bloques, ...datos.map(f => ({
      tipo: "p", lista: "", fragmentos: [{ texto: marca + JSON.stringify(f) }]
    }))];
    const longitud = documento.flatMap(b => b.fragmentos).reduce((total, f) => total + f.texto.length, 0);
    if (longitud > 50000) throw Error("La minuta y la asistencia admiten hasta 50,000 caracteres.");
    return { version: 1, bloques: documento };
  };
  lista.addEventListener("change", e => {
    if (!e.target.matches("[data-am-presente]")) return;
    const indice = Number(e.target.dataset.amPresente);
    filas[indice].presente = e.target.checked;
    cambio();
    lista.querySelector(`[data-am-presente="${indice}"]`)?.focus();
  });
  lista.addEventListener("click", e => {
    if (!e.target.matches("[data-am-quitar]")) return;
    filas.splice(Number(e.target.dataset.amQuitar), 1);
    cambio();
    formulario?.querySelector("summary")?.focus();
    formulario?.dispatchEvent(new Event("actualizar-opciones"));
  });
  if (formulario) {
    const buscar = formulario.querySelector("[data-am-buscar]");
    const opciones = formulario.querySelector("[data-am-usuario]");
    const nombre = formulario.querySelector("[data-am-nombre]");
    const detalle = formulario.querySelector("[data-am-detalle]");
    const aviso = formulario.querySelector("[role=status]");
    const filtrar = () => {
      const q = clave(buscar.value);
      opciones.innerHTML = '<option value="">Seleccionar usuario</option>' + usuarios
        .filter(u => clave(u.nombre).includes(q) && !filas.some(f => f.id === String(u.id)))
        .map(u => `<option value="${esc(u.id)}">${esc(u.nombre)}</option>`).join("");
    };
    buscar.addEventListener("input", filtrar);
    formulario.addEventListener("actualizar-opciones", filtrar);
    formulario.querySelector("[data-am-agregar]").addEventListener("click", () => {
      const persona = usuarios.find(u => String(u.id) === opciones.value);
      const n = limpiar(persona?.nombre || nombre.value);
      if (!n) { aviso.textContent = "Selecciona un usuario o escribe el nombre."; return; }
      const id = persona ? String(persona.id) : "externo:" + clave(n);
      if (filas.some(f => f.id === id || (!persona && clave(f.nombre) === clave(n)))) {
        aviso.textContent = "La persona ya está en la lista de asistencia.";
        return;
      }
      filas.push({ id, nombre: n, detalle: persona ? "" : limpiar(detalle.value), presente: true, adicional: true });
      nombre.value = detalle.value = buscar.value = "";
      aviso.textContent = "Asistente añadido. Guarda los cambios de la actividad.";
      filtrar();
      cambio();
    });
    filtrar();
  }
  pintar();
}

export function asistenciaHtml(editable) {
  return `<details class="am-asistencia" data-am-asistencia>
    <summary><strong>Asistencia</strong> <span class="muted xs" data-am-resumen></span></summary>
    <ul data-am-lista></ul>
    ${editable ? `<details data-am-adicional>
      <summary>+ Añadir asistente</summary>
      <label class="f">Buscar en GESTIÓN<input type="search" data-am-buscar></label>
      <label class="f">Usuario<select data-am-usuario></select></label>
      <label class="f">Nombre de asistente externo<input type="text" maxlength="160" data-am-nombre></label>
      <label class="f">Cargo o institución (opcional)<input type="text" maxlength="160" data-am-detalle></label>
      <button type="button" class="btn sm" data-am-agregar>Añadir asistente</button>
      <p class="muted xs" role="status"></p>
    </details>` : ""}
  </details>`;
}
