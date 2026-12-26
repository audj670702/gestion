# SCaD Gestión

**App operativa** · https://gestion.scad.mx

Para desarrollo, consultar [AGENTS.md](AGENTS.md), la [biblioteca técnica](docs/README.md) y las [premisas generales SYS](https://github.com/audj670702/scad-sys/blob/main/AGENTS.md). Este repositorio público contiene la PWA, no las fuentes privadas de Wix.

Seguimiento de proyectos e integración del expediente técnico.

Vistas por rol de la EO: **Dirección** (EJECUTIVO), **Operación** (colaborador responsable) e **Instancia** (CLIENTE). El ADM (incluido el principal) alterna las tres desde el menú de cuenta y ve **Panel de Control**. Sólo en Operación se trabaja el checklist; Dirección e Instancia son de consulta.

Menú de cuenta: avatar + nombre a mostrar, correo, Actualizar, Editar perfil (`sysPwaProfile`), Cerrar sesión. Instalar app: aviso del navegador en Android; tutorial en video (`assets/tutorial-instalar-app.mp4`) en iPhone.

- Identidad y sesión: SYS (`sys-autenticacion?app=GESTION`, token firmado).
- Backend: Wix (`backend/gestionCore.js`, endpoints `gestionPwaContext`, `gestionTokenRefresh`, `gestionApi`, `gestionArchivo`). El código del backend no se publica en este repositorio.
- Documentos: Drive de la Empresa Operadora (carga directa desde el navegador).
- Panel ADM: Wix (`/panel-gestion`).

Programación: modelo NEXUS extendido. Las actividades llegan en el contexto SYS (`actividades`). **Requeridas** (origen ADM): las programa el administrador, generales de la EO o de un proyecto. **Propias** (origen USUARIO): las programa el colaborador, siempre ligadas a un proyecto suyo. Las de proyecto se marcan cumplidas desde la actividad o desde Seguimiento (siempre dejan anotación); el ADM puede convertir una propia en requerida. Calendario, lista, filtros por origen y tipo, búsqueda, agenda por proyecto y bloque «Actividades de hoy».

**Versión del código PWA en GitHub:** v0.16.16 (contrastada en `js/app.js`, `index.html` y `sw.js` el 25-12-2026; publicación no verificada).

Documentos por requerimiento: todos los archivos se conservan y se muestran en su detalle, con nombre original, autor y fecha. El backend asigna un nombre `<folio-proyecto>-R<requerimiento>-<consecutivo>.<extensión>` y reserva el consecutivo antes de abrir la carga directa a Drive. Los reintentos de confirmación no crean documentos duplicados.

La carpeta del proyecto se elige en el Panel ADM con Google Picker, usando la misma cuenta de Google conectada por el administrador principal de la EO. Las cargas nuevas usan esa carpeta; los documentos existentes conservan su ubicación. Si no se ha elegido una carpeta, se mantiene la estructura automática anterior.

**Orden de activación documentado para la integración de Drive (histórico):** publicar primero los cambios de Wix (Panel v0.6.0, `gestionAdmin.web.js`, `gestionCore.js`) y después la PWA compatible. No son referencias de versión vigente del backend. La colección privada `GES_CargasArchivos` y los campos de carpeta/trazabilidad deben existir antes de activar el backend. No se amplía el permiso de Google más allá de `drive.file`.

Identidad gráfica aprobada en encabezado y acceso. Barra azul flotante (estilo NEXUS): Proyectos, Programación y Opciones. Opciones conserva cuenta, vistas por rol y Panel ADM.

Inicio: logotipo centrado con zoom y disolución. Respeta movimiento reducido y libera la pantalla incluso si falla la red.


## Consulta privada de documentos

Visualizar y Descargar usan los permisos de GESTIÓN y la conexión de Drive de la EO; el usuario no necesita permisos personales de Google. El backend valida el acceso en cada bloque de hasta 4 MiB. El service worker entrega un flujo al navegador y no guarda documentos en caché ni tokens de Drive. Las sesiones temporales requieren mantener la app abierta; si caducan, se vuelve a abrir el documento desde su requerimiento.

La vista previa usa los visores nativos para PDF, imágenes, audio y video compatibles. Los otros formatos se descargan para abrirse con su aplicación. Para archivos de hasta 16 MiB la descarga usa una copia temporal en memoria compatible con el navegador; los mayores usan navegación de descarga por flujo en un iframe. Los documentos privados nunca se guardan en caché. La compatibilidad de descarga por flujo en navegadores móviles debe verificarse. Las cargas aceptan cualquier formato hasta 1 GiB y usan bloques de 8 MiB con reconsulta del avance ante un corte. No se promete recuperación tras cerrar la app.

Backend: gestionCore v0.7.0 y sysDriveLeerBloque en sysGoogleDrive, con transporte binario HTTPS. La ruta anterior permanece para clientes antiguos y conserva su límite de consulta de 8 MiB; la nueva interfaz usa lectura por bloques.

Programación v0.11.0: modos Calendario/Lista con iconos, búsqueda ampliada con limpieza y filtros de origen simétricos. Navegación de mes con Hoy y Siguiente actividad futura según filtros, sin limitarse al mes visible. El resumen cuenta ocurrencias: total filtrado, mes visible, hoy y futuras no cumplidas.

Programación v0.14.0: actividad independiente con cero, uno o varios proyectos; visibilidad combinable por rol funcional, proyectos, instancias, usuarios o toda la EO. Participantes separados de visibilidad. Filtros de proyecto, participante y alcance. Backend gestionCore v0.10.0 y sysProgramacionCore v0.2.0; panel Programación v0.3.0. Se conserva el ID único para Google Calendar y las actividades anteriores conservan sus reglas hasta editarse.

Reporte por hitos: en Proyectos / Mis proyectos, seleccionar **Reporte por hitos** junto a Tarjetas y Tabla. Conserva filtros y casillas. Los iconos Excel y PDF exportan la cadena de hitos del alcance elegido. Cada consulta y cada exportación usan la vista activa; antes de exportar se vuelve a validar la lista y el acceso al detalle en el backend. No amplía los permisos ni utiliza los servicios del panel ADM.

Menú de opciones v0.15.28: iconos vectoriales uniformes para vistas y acciones; Asistencia abre WhatsApp al +52 461 198 0019 con un mensaje prellenado que el usuario envía. Se conservan las opciones disponibles según el rol.
