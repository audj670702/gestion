# SCaD GESTIÓN · Instrucciones de desarrollo

APP: `GESTION` · PWA: https://gestion.scad.mx · Panel ADM: https://www.scad.mx/panel-gestion

## Antes de intervenir

- Consultar obligatoriamente las [premisas generales SYS](https://github.com/audj670702/scad-sys/blob/main/AGENTS.md), este archivo, [README.md](README.md) y el [mapa técnico](docs/README.md). Recuperar sólo las fuentes pertinentes al requerimiento.
- Identificar si el cambio afecta la PWA, el Panel ADM Wix, el backend Wix o dependencias SYS. Confirmar sus versiones respectivas y contratos antes de modificar. No presumir que el código de GitHub coincide con producción.
- El alcance de este repositorio público es el cliente PWA y su documentación publicable. Las fuentes privadas de Wix, esquemas internos no publicables, secretos y datos de usuarios no se incorporan aquí. Si falta una fuente necesaria, informar antes de intervenir.

## Particularidades de GESTIÓN

- Conservar la identidad y contexto SYS (`GESTION`, EO, USR), así como las vistas Dirección, Operación e Instancia y los permisos del Panel ADM. La vista escogida en cliente no concede permisos; el servidor autoriza cada consulta, acción, archivo y exportación.
- Distinguir la visibilidad general de un proyecto del acceso a registros individuales por referencia explícita. No ampliar por inferencia el acceso al proyecto ni anular las restricciones de cada registro. Contrastar las reglas con el backend vigente cuando se intervenga.
- Preservar la separación entre proyectos, requerimientos, seguimientos, actividades y documentos, incluidos los hilos y las relaciones entre registros. La participación en una actividad y su visibilidad son conceptos distintos.
- Las consultas y exportaciones deben respetar los filtros y la vista activa; revalidar el alcance contra el servidor. Evitar cruces de contexto al cambiar de vista o sesión.
- Reutilizar autenticación, perfil, Asistente IA y servicios Google de SYS según sus contratos. Las cargas y consultas privadas de documentos conservan su autorización GESTIÓN; no exponer credenciales ni cachear documentos privados. Integrar el monitor TVD sólo mediante el estándar central cuando corresponda, sin duplicar la gestión televisiva.
- Mantener navegación, barras y modales coherentes con la UI existente; no representar opciones inhabilitadas como operativas. Mantener juntos los elementos de un flujo y preservar los filtros y su contexto.

## Entrega y validación

- Cambios funcionales y publicación requieren la autorización correspondiente, conforme a SYS.
- Cuando se modifique la PWA, verificar el versionado de `js/app.js`, las referencias en `index.html`, las importaciones afectadas y la versión de caché de `sw.js`. Actualizar las referencias que correspondan para impedir servir archivos incompatibles.
- Si cambian contratos PWA/backend, coordinar su activación, compatibilidad con clientes existentes y pruebas antes de publicar. No publicar un cliente dependiente de un backend aún no disponible.
- Ejecutar pruebas pertinentes. Para reportes existen pruebas Node en `tests/`; complementar con verificaciones de roles, filtros y alcance cuando aplique.
- Actualizar la biblioteca solamente con cambios o reglas útiles. No duplicar documentación SYS ni crear archivos administrativos por rutina.
