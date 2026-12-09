import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarSeguimientos, fechaSeguimiento, filtrarSeguimientos, generarReporteSeguimientos } from '../js/reporteSeguimientos.js';

for (const vista of ['DIRECCION', 'OPERACION', 'INSTANCIA']) {
  test(`consulta directa con el alcance de ${vista}`, async () => {
    const llamadas = [];
    const consultar = async (accion, datos) => {
      llamadas.push(accion);
      assert.equal(datos.vista, vista);
      assert.deepEqual(datos.filtros, { proyectos: ['permitido'], bandera: 'NORMAL' });
      return { grupos: [{ proyecto: { id: 'permitido' }, seguimiento: [] }] };
    };
    const opciones = { consultar, vista, vigente: () => true, preparar: detalle => detalle.seguimiento };
    assert.deepEqual(await consultarSeguimientos({ ...opciones, filtros: { proyectos: ['permitido'], bandera: 'NORMAL', q: 'local' } }), []);
    assert.deepEqual(llamadas, ['SEG_REPORTE']);
  });
}

test('un grupo fuera de selección o un cambio de sesión impiden obtener filas', async () => {
  let vigente = true;
  const opciones = { vista: 'INSTANCIA', vigente: () => vigente, filtros: { proyectos: ['1'] }, preparar: () => [] };
  const consultar = grupo => async () => ({ grupos: [grupo()] });
  await assert.rejects(consultarSeguimientos({ ...opciones, consultar: consultar(() => ({ proyecto: { id: '2' }, seguimiento: [] })) }), /verificar el seguimiento/);
  await assert.rejects(consultarSeguimientos({ ...opciones, consultar: consultar(() => {
    vigente = false;
    return { proyecto: { id: '1' }, seguimiento: [] };
  }) }), /La consulta cambió/);
});

test('combina todos los filtros e incluye los extremos del período en hora de México', () => {
  const fila = { proyectoId: '1', estatusId: 'EN_PROCESO', banderaId: 'ATENCION', responsableId: 'r',
    instancias: [{ id: 'a' }, { id: 'b' }], ...fechaSeguimiento('2026-11-28T01:00:00Z') };
  assert.equal(fila.dia, '2026-11-27');
  assert.equal(fechaSeguimiento('2026-11-27').dia, '2026-11-27');
  const filtros = { proyecto: '1', estatus: 'EN_PROCESO', bandera: 'ATENCION', responsable: 'r', instancia: 'b', desde: fila.dia, hasta: fila.dia };
  assert.deepEqual(filtrarSeguimientos([fila], filtros), [fila]);
  for (const cambio of [{ proyecto: '2' }, { estatus: 'DETENIDO' }, { bandera: 'NORMAL' },
    { responsable: 's' }, { instancia: 'c' }, { desde: '2026-11-28' }, { hasta: '2026-11-26' }]) {
    assert.deepEqual(filtrarSeguimientos([fila], { ...filtros, ...cambio }), []);
  }
});

test('buscar combina texto sin acentos con filtros y reconoce instancias', () => {
  const fila = { proyectoId: '1', nota: 'Revisión técnica', instancias: [{ id: 'i', nombre: 'Dirección de Obras' }] };
  assert.deepEqual(filtrarSeguimientos([fila], { proyecto: '1', q: ' revision TECNICA ' }), [fila]);
  assert.deepEqual(filtrarSeguimientos([fila], { instancia: 'i', q: 'direccion de obras' }), [fila]);
  assert.deepEqual(filtrarSeguimientos([fila], { proyecto: '2', q: 'revision' }), []);
});

test('PDF conserva las columnas elegidas y el orden de las filas recibidas', async () => {
  let tabla;
  class Pdf {
    internal = { pageSize: { getWidth: () => 420, getHeight: () => 297 } };
    setTextColor() {}
    setFontSize() {}
    splitTextToSize(texto) { return [texto]; }
    text() {}
    autoTable(datos) { tabla = datos; }
    output() { return new Blob(); }
  }
  await generarReporteSeguimientos('pdf', [{ nota: 'Segunda', autor: 'A' }, { nota: 'Primera', autor: 'B' }], {
    columnas: [['nota', 'Anotación']], base: 'seguimientos', titulo: 'Seguimientos',
    cargarPdf: async () => Pdf, descargar: (_, nombre) => assert.equal(nombre, 'seguimientos.pdf')
  });
  assert.deepEqual(tabla.head, [['No.', 'Anotación']]);
  assert.deepEqual(tabla.body, [[1, 'Segunda'], [2, 'Primera']]);
  assert.equal(tabla.columnStyles[9], undefined);
});

test('la consulta múltiple envía todos los filtros al backend y no abre expedientes', async () => {
  const pedidos = [];
  const filtros = { proyectos: ['c', 'a'], responsables: ['r'], instancias: ['i'], estatus: 'EN_PROCESO', bandera: 'ATENCION', desde: '2026-11-01', hasta: '2026-11-30' };
  const opciones = {
    vista: 'DIRECCION', vigente: () => true, filtros,
    consultar: async (accion, datos) => {
      pedidos.push(accion);
      assert.deepEqual(datos.filtros, filtros);
      return { grupos: ['a', 'c'].map(id => ({ proyecto: { id }, seguimiento: [] })) };
    },
    preparar: detalle => detalle.seguimiento
  };
  await consultarSeguimientos(opciones);
  assert.deepEqual(pedidos, ['SEG_REPORTE']);
  const filas = ['a', 'b', 'c'].map(proyectoId => ({ proyectoId }));
  assert.deepEqual(filtrarSeguimientos(filas, { proyectos: ['c', 'a'] }), [filas[0], filas[2]]);
  assert.deepEqual(filtrarSeguimientos(filas, { proyectos: [] }), filas);
});

test('instancias y responsables admiten varias opciones y se combinan entre sí', () => {
  const filas = [
    { responsableId: 'r1', instancias: [{ id: 'i2' }] },
    { responsableId: 'r2', instancias: [{ id: 'i3' }, { id: 'i1' }] },
    { responsableId: 'r3', instancias: [{ id: 'i1' }] },
    { responsableId: 'r1', instancias: [{ id: 'i3' }] }
  ];
  assert.deepEqual(filtrarSeguimientos(filas, { responsables: ['r1', 'r2'], instancias: ['i1', 'i2'] }), filas.slice(0, 2));
  assert.deepEqual(filtrarSeguimientos(filas, { responsables: [], instancias: [] }), filas);
});


test('busqueda global reconoce todos los campos y palabras en distintas columnas', () => {
  const fila = { fecha: '5/12/26, 10:30', dia: '2026-12-05', proyecto: 'GES-0020 Puente', estatus: 'En proceso', bandera: 'Dificultad', instancias: [{ id: 'i', nombre: 'Obras Públicas' }], responsable: 'María Pérez', autor: 'Juan López', referencia: 'Escritura', nota: 'Revisión técnica' };
  for (const q of ['10:30', '2026-12-05', 'GES-0020', 'proceso', 'dificultad', 'obras publicas', 'maria', 'juan', 'escritura', 'revision tecnica', 'puente lopez escritura']) assert.deepEqual(filtrarSeguimientos([fila], { q }), [fila], q);
  assert.deepEqual(filtrarSeguimientos([fila], { q: 'puente inexistente' }), []);
});
