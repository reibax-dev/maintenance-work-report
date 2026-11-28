
## Descripción JSDoc al inicio de `src/` (28 de noviembre de 2026)

**Solicitud aprobada:** añadir una descripción breve de la responsabilidad de cada archivo de `src/` en formato JSDoc.

- Se añadió un bloque `/** ... @fileoverview ... */` al comienzo de los 23 archivos JavaScript de `src/`, incluidos configuración, controladores, middlewares, modelos, repositorios, rutas y utilidades.
- Son comentarios; no se modificó la lógica ni la base de datos. `npm test` terminó con 54 tests correctos en 11 archivos.
- Para revertir este cambio, retirar solo el bloque `@fileoverview` inicial de cada archivo de `src/`. No se hizo ningún commit.

## Descripción JSDoc en `dataBase/` y `test/` (28 de noviembre de 2026)

**Solicitud aprobada:** aplicar a los archivos de base de datos y tests el mismo encabezado JSDoc usado en `src/`.

- Se añadió `@fileoverview` al comienzo de los 2 archivos JavaScript de `dataBase/` y los 12 de `test/`, incluido `test/helpers.js`. Cada descripción resume la función concreta del archivo.
- Los encabezados son comentarios: no cambian el seed, la migración, las pruebas ni los datos guardados. `npm test` pasó con 54 tests en 11 archivos.
- Para revertir, retirar únicamente el bloque JSDoc inicial de estos 14 archivos. No se hizo ningún commit.
