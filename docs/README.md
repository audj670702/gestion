# GESTIÓN · Biblioteca técnica

Índice inicial de fuentes y dependencias. Consultar [README](../README.md), [AGENTS](../AGENTS.md) y las [premisas generales SYS](https://github.com/audj670702/scad-sys/blob/main/AGENTS.md).

## Fuentes de la PWA

El código cliente ya reside en este repositorio; no se generan copias. Referencia inicial: commit [5f08611](https://github.com/audj670702/gestion/tree/5f086116480f5ca2b7e2138ccc00544e5fd62a71), contrastado el 25-12-2026. `js/app.js`, referencias principales de `index.html` y `sw.js` identificados como v0.16.16. Esto no confirma la versión publicada.

| Área | Archivos de referencia |
|---|---|
| Entrada y presentación | [index.html](../index.html), [css/gestion.css](../css/gestion.css), [js/inicio.js](../js/inicio.js), [js/bienvenida.js](../js/bienvenida.js) |
| Identidad y comunicación | [js/auth.js](../js/auth.js), [js/api.js](../js/api.js) |
| Inicio, proyectos, requerimientos y seguimientos | [js/app.js](../js/app.js) |
| Programación y alcance | [js/programacion.js](../js/programacion.js), [js/programacionAlcance.js](../js/programacionAlcance.js) |
| Minutas y asistencia | [js/actividadMinuta.js](../js/actividadMinuta.js), [js/actividadAsistencia.js](../js/actividadAsistencia.js), [js/accionesUi.js](../js/accionesUi.js) |
| Consulta de documentos | [js/documentos.js](../js/documentos.js), [js/api.js](../js/api.js), [sw.js](../sw.js) |
| Reportes | [js/reporteProyectos.js](../js/reporteProyectos.js), [js/reporteHitos.js](../js/reporteHitos.js), [js/reporteSeguimientos.js](../js/reporteSeguimientos.js) |
| Asistente IA | [js/asistenteIa.js](../js/asistenteIa.js), [css/asistenteIa.css](../css/asistenteIa.css) |
| Instalación y caché | [manifest.json](../manifest.json), [sw.js](../sw.js) |
| Validación | [tests/reporteHitos.test.mjs](../tests/reporteHitos.test.mjs), [tests/reporteSeguimientos.test.mjs](../tests/reporteSeguimientos.test.mjs) |

## Dependencias fuera de este repositorio

- **Wix:** Panel ADM en `/panel-gestion`, backend de GESTIÓN y puntos de entrada HTTP identificados en el README y el cliente. El API de la PWA incluye `gestionPwaContext`, `gestionTokenRefresh`, `gestionApi` y `gestionArchivo`; usa token SYS.
- **SYS:** [biblioteca común](https://github.com/audj670702/scad-sys) (acceso autorizado): identidad, contexto, perfil y servicios comunes, incluido Asistente IA y Google. La lógica de negocio específica de GESTIÓN no debe duplicarse en SYS.
- **Monitor TVD:** consultar la norma SYS. La integración concreta en GESTIÓN no se ha localizado en las fuentes PWA revisadas; contrastarla cuando se requiera.

El repositorio PWA es público. Las fuentes privadas de Wix y su documentación interna se conservan en [scad-gestion](https://github.com/audj670702/scad-gestion) (repositorio privado, acceso autorizado). Consultarlo si el cambio requiere backend o Panel ADM; no copiar esas fuentes aquí.

## Mantenimiento incremental

Al realizar un desarrollo, recuperar sus códigos y dependencias vigentes, contrastar el contrato, registrar la decisión relevante y actualizar el índice sólo si cambia. Conservar la estructura existente de la PWA; no realizar migraciones ni duplicar código por motivos documentales.

Estado inicial: mapa de fuentes e instrucciones particulares preparados. La biblioteca privada de Wix está enlazada. Sin cambios funcionales ni pruebas de ejecución en esta intervención.
