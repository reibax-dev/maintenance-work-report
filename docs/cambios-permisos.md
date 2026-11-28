# Cambios y permisos

## Administrador inicial (28 de noviembre de 2026)

**Solicitud aprobada:** crear un administrador inicial siguiendo el patrón del repositorio Bugpedia del profesor. No se ha hecho ningún commit; el usuario hará los commits.

### Cambio realizado

- `dataBase/scripts/01-seed.js`: se añade una inserción idempotente en `users` para `admin` (`admin@reibax.com`, rol `admin`). La contraseña inicial `administrador` se almacena como hash bcrypt, nunca como texto plano. Se usa `$setOnInsert` para no sobrescribir la cuenta si ya existe.
- No se han cambiado registro, login, rutas, modelos ni permisos. El login actual sigue pidiendo **email y contraseña**, igual que el del profesor; para entrar como administrador se usa `admin@reibax.com` y `administrador`.

### Alcance y estado de la base de datos

El seed se ejecuta automáticamente solo al crear un volumen nuevo de MongoDB. El 28 de noviembre, con Docker en marcha, se consultó la base existente: no había ninguna cuenta con `username: admin` ni con `email: admin@reibax.com`. Se ejecutó la misma inserción idempotente en la colección `users` de la base actual. MongoDB devolvió `upsertedCount: 1`. Una consulta posterior confirmó `username: admin`, `email: admin@reibax.com`, `role: admin` y el hash bcrypt esperado. No se reinició ni borró el volumen, ni se modificaron partes u otras cuentas.

### Verificación y reversión

Verificar que el script tiene sintaxis válida y que el hash coincide con la contraseña inicial. Para revertir el cambio de código, retirar únicamente el bloque `db.users.updateOne` añadido al seed. Si la cuenta ya se insertó en MongoDB, su eliminación es una operación de datos separada que debe supervisarse; no borrar otros usuarios ni partes. Cambiar la contraseña inicial después de una demostración si la base va a seguir utilizándose.

## Login con nombre de usuario (28 de noviembre de 2026)

**Solicitud aprobada:** sustituir email por `username` en el login de `user` y `admin`. No se ha hecho ningún commit.

### Cambios realizados

- `src/controllers/auth.controller.js`: el login exige `username` y `password`; rechaza un nombre vacío o un tipo incorrecto con `400`. Conserva la verificación bcrypt, el JWT y la exclusión de la cuenta de archivo.
- `src/repository/user.repository.js`: busca por `username` y carga `password_hash` solo para comprobar la contraseña. El email sigue siendo obligatorio y único en el registro, pero ya no sirve para iniciar sesión.
- Las colecciones `postman/presentacion.postman_collection.json` y `postman/maintenance.postman-collection.json` envían `username` en los tres logins. El entorno de presentación sustituye `demoEmail` por `demoUsername`; la colección general sustituye `adminEmail` por `adminUsername`.
- `_test_/login.test.js`: prueba el acceso con nombre y contraseña y el rechazo del email como identificador.

### Uso y reversión

Para entrar como administrador: `POST /api/auth.router/login` con `{"username":"admin","password":"administrador"}`. Los usuarios normales emplean el nombre que indicaron al registrarse. Hay que volver a importar el entorno y las colecciones de Postman para disponer de las nuevas variables. Para revertir este paso, restaurar selectivamente los archivos enumerados arriba y eliminar solo este bloque de documentación; la cuenta admin creada en MongoDB no necesita modificarse.

## Nombre histórico del autor en partes nuevos (28 de noviembre de 2026)

**Solicitud aprobada:** ejecutar únicamente el primer paso para conservar el nombre del autor en cada parte. No se ha hecho ningún commit.

### Cambios realizados

- `src/models/workReport.model.js`: añade `author_username` como texto del propio parte, con longitud máxima de 120 caracteres. Es opcional por ahora para que los partes existentes, que no lo tienen, sigan pudiendo leerse y editarse.
- `src/repository/workReport.repository.js`: al crear un parte, consulta el usuario actual en MongoDB por el ID autenticado y copia su nombre a `author_username`. Rechaza la creación con `401` si esa cuenta ya no existe. El cliente no puede elegir este campo ni modificarlo mediante `PUT` o `PATCH`; `created_by_user_id` permanece como referencia para permisos y consultas.
- `tests/permissions.test.js`: comprueba que el nombre guardado procede de la cuenta actual y que un valor enviado por el cliente no puede reemplazarlo.

### Alcance y reversión

Solo los **partes creados después de desplegar este cambio** tendrán `author_username`. No se ha migrado ningún parte antiguo ni se ha borrado ningún usuario. Las consultas siguen usando `populate()` para el autor; el nuevo campo aparecerá también en el documento del parte. El borrado de usuarios sigue pendiente. Para revertir este paso, quitar el campo del modelo, la lectura y asignación en el repositorio y la adaptación del test; los nombres ya guardados en MongoDB pueden dejarse como datos históricos sin afectar al esquema anterior.

## Borrado de usuarios por administrador (28 de noviembre de 2026)

**Solicitud aprobada:** permitir que `admin` borre usuarios sin perder el nombre del autor en los partes hechos. No se ha hecho ningún commit ni se ha borrado ninguna cuenta real durante la implementación.

### Cambios realizados

- `src/routes/api/user.router.js` y `src/routes/router.js`: nuevas rutas `GET /api/users`, `GET /api/users/:id` y `DELETE /api/users/:id`, todas protegidas con `isAuthenticated` e `isAdmin`. El listado permite al administrador obtener el ID de la cuenta que quiere eliminar.
- `src/repository/user.repository.js`: antes de borrar, rellena `author_username` en los partes de esa cuenta que aún no lo tienen. Conserva el nombre ya guardado en los partes nuevos, porque corresponde al momento de creación. Si algún parte sigue sin nombre, responde `409` y no borra la cuenta. Después elimina solo el documento de usuario; no elimina partes.
- `src/controllers/user.controller.js`: la ruta de borrado valida el ID, devuelve `404` si el usuario no existe y `200` con los datos públicos del usuario borrado si termina correctamente.
- `src/middlewares/auth.middleware.js`: en cada petición protegida verifica que el usuario del JWT sigue existiendo en MongoDB y toma de allí su rol actual. Un token de una cuenta borrada devuelve `401`.
- `_test_/isAuthenticated.test.js` y `_test_/userDeletion.test.js`: cubren el rechazo del token de una cuenta borrada y el orden de conservación del nombre antes del borrado.

### Funcionamiento y límites

Para borrar una cuenta: `DELETE /api/users/:id` con `Authorization: Bearer <token-admin>`. Un `user` recibe `403`; sin token, `401`. Los partes siguen apareciendo en `GET /api/workReport` y `GET /api/workReport/:id`, con `author_username` en el propio documento. Como `created_by_user_id` se conserva para identificar históricamente la cuenta, `populate()` devolverá `null` en ese campo tras el borrado. Los partes antiguos que carecían de `author_username` reciben el nombre que tiene la cuenta **en el momento del borrado**; no es posible reconstruir nombres anteriores si se cambiaron y no fueron registrados. La actualización de partes y el borrado son dos operaciones de MongoDB; la configuración actual no usa transacciones. Si el borrado falla después de copiar los nombres, los partes quedan enriquecidos y la cuenta permanece.

### Reversión

Desmontar `userRouter`, retirar el archivo de rutas y restaurar selectivamente `remove` en `user.repository.js` y `isAuthenticated` en `auth.middleware.js`, junto con los tests de esta sección. Los nombres ya copiados en MongoDB pueden conservarse: retirarlos no es necesario para desactivar la función y perderlos dañaría el histórico. Si una cuenta se borró después de desplegar la función, revertir código **no recupera esa cuenta**; habría que restaurarla desde una copia de seguridad.

## Comprobación completa y Postman (28 de noviembre de 2026)

**Solicitud aprobada:** ejecutar las comprobaciones de extremo a extremo y revisar las colecciones de Postman. No se ha hecho ningún commit.

### Prueba real contra MongoDB

Se arrancó la API local con `npm start` y se conectó a `maintenance_db` en Docker. Se registraron dos cuentas temporales con nombres únicos, se inició sesión con ambos nombres y con `admin`, y se usó un equipo ya existente del catálogo. Resultados observados:

| Comprobación | Resultado |
| --- | --- |
| Registro de dos usuarios | `201` en ambos casos |
| Login de ambos usuarios y del admin | `200` en los tres casos |
| Listar partes sin token | `401` |
| Listar o borrar usuarios como `user` | `403` |
| Consultar equipos como usuario | `200` |
| Crear y consultar un parte como autor | `201` y `200`; `author_username` correcto |
| Editar el parte de otro usuario | `403` |
| Listar y borrar al autor como admin | `200` |
| Consultar el parte tras borrar al autor | `200`; conserva `author_username` y `created_by_user_id` poblado es `null` |
| Usar el token de la cuenta borrada | `401` |
| Limpiar el parte y la otra cuenta de prueba | `200` en ambos borrados |

Las cuentas y el parte temporales fueron eliminados al finalizar. No se creó ni borró ningún equipo durante esta prueba. La cuenta admin real y los partes anteriores no se modificaron. Esta comprobación verifica las rutas con una base real, pero no sustituye una ejecución dentro de la interfaz de Postman.

### Revisión de Postman

- `postman/maintenance.postman-collection.json`: se añadieron los IDs de los dos usuarios registrados, una carpeta final para crear un parte, borrar su autor como admin, comprobar el histórico y el rechazo del token, y eliminar el parte y la segunda cuenta. El equipo de prueba que crea la colección general sigue permaneciendo, porque el borrado de equipo devuelve `409`.
- `postman/presentacion.postman_environment.json` y la colección general usan por defecto `http://localhost:3004/api`, el puerto publicado por Docker según `.env`. Si se arranca con `npm start` directamente en el Mac, cambiar `baseUrl` a `http://localhost:3000/api`.
- `adminUsername` queda predefinido como `admin`; `adminPassword`, `password`, `demoUsername` y `demoPassword` deben rellenarse localmente. No se exportan contraseñas ni tokens reales.
- Se validaron los JSON y la sintaxis de todos los scripts Postman: 31 peticiones en la colección general y 4 en la presentación. No hay `newman` instalado, por lo que no se ejecutó la colección exportada con el runner de Postman; el flujo equivalente sí se ejecutó con llamadas HTTP reales.

### Reversión

Retirar la carpeta `5. Borrar usuario y conservar histórico`, las variables `ownerId`, `otherId` y `historicalReportId`, y la captura de IDs en los dos registros de la colección general. Restablecer los valores de `baseUrl` y `adminUsername` si se desea. Este bloque de verificación no requiere revertir datos de MongoDB: los datos temporales ya se limpiaron.

## Validación de la referencia al equipo (28 de noviembre de 2026)

**Solicitud aprobada:** impedir que un parte nuevo o editado apunte a un equipo inexistente. No se ha hecho ningún commit ni se han modificado datos de MongoDB durante este cambio.

### Cambios realizados

- `src/repository/workReport.repository.js`: al recibir `equipment_id` en una creación, `PUT` o `PATCH`, comprueba primero que sea un `ObjectId` válido (`400` si no lo es) y luego busca el equipo (`404` si no existe). Solo guarda el parte tras ambas comprobaciones. En las ediciones se verifica antes que el usuario sea autor o admin; una persona sin permiso recibe `403` sin consultar el equipo. Si el campo no se envía al crear, la validación `required` de Mongoose sigue devolviendo `400`.
- `tests/equipmentReference.test.js`: cinco casos unitarios, sin MongoDB, comprueban ID inválido, equipo inexistente, equipo válido, rechazo de la edición con referencia inexistente y prioridad del permiso de autor. La batería completa terminó con 49 tests correctos en 10 archivos.

### Alcance y reversión

No cambia el modelo ni los partes ya guardados. La comprobación evita nuevas referencias rotas por estas rutas, pero no repara referencias anteriores que ya pudieran existir. Para revertir este paso, retirar la función `validateEquipmentId`, sus llamadas en `create` y `update`, las importaciones de `mongoose` y `equipmentRepository`, y el archivo de prueba añadido; eliminar solo esta sección del documento.

## Mensaje de arranque de la API (28 de noviembre de 2026)

**Solicitud aprobada:** corregir el mensaje de arranque que anunciaba `/docs` aunque esa ruta no está activada. No se ha hecho ningún commit.

- `src/index.js`: el mensaje indica `/api`, el puerto interno `3000` y el puerto publicado por Docker (`APP_PORT`). Se quitó el comentario que anunciaba la documentación interactiva como disponible.
- No se han cambiado las rutas ni se ha activado Swagger. En ejecución directa con `npm start`, la API escucha en `localhost:3000`; con Docker se accede por el puerto configurado en `APP_PORT`.
- Para revertir, restaurar el texto anterior del `console.log` y el comentario retirado. No hay datos de MongoDB afectados.

## Actualización del README y la memoria (28 de noviembre de 2026)

**Solicitud aprobada:** corregir los puntos 2 y 3 de la revisión: documentación desactualizada y ejemplo de consulta sin autenticación. No se han cambiado rutas, modelos ni datos de MongoDB; no se ha hecho ningún commit.

- `README.md`: describe el registro, login con `username`, roles, arranque con Docker o Node, tests, Postman y datos del seed. El ejemplo de `curl` hace login, copia `data.token` y lo envía como Bearer antes de consultar equipos y partes. Indica que al usar Docker hay que poner `MONGO_HOST=mongo` en `.env`, mientras que Node ejecutado en el Mac usa `127.0.0.1`. Advierte que el seed solo corre con un volumen vacío y que `/docs` no está activo.
- `docs/memory.md`: actualiza los nueve apartados obligatorios del bootcamp con el modelo, referencias y datos embebidos, arquitectura real sin carpeta `services`, permisos, tabla completa de endpoints y códigos, 49 tests unitarios, comprobación manual con MongoDB y límites del histórico de equipos y del borrado concurrente de usuarios.
- `src/controllers/auth.controller.js` y `src/routes/api/auth.router.js`: se corrigen las rutas indicadas en JSDoc, el ejemplo del identificador de login y una referencia a un archivo Swagger inexistente. No cambia el comportamiento de la API.
- La ruta real de autenticación se documenta como `/api/auth.router`, no `/api/auth`. `DELETE /api/equipment/:id` figura como bloqueada con `409`.

Para revertir este bloque, restaurar selectivamente las versiones anteriores de `README.md`, `docs/memory.md` y los comentarios de `src/controllers/auth.controller.js` y `src/routes/api/auth.router.js`, y retirar solo esta sección. No hay cambios de base de datos que revertir.

## Histórico y borrado de equipos (28 de noviembre de 2026)

**Solicitud aprobada:** resolver el punto 2: permitir que el admin borre equipos sin perder la ubicación registrada en los partes, y documentar el cambio. No se ha hecho ningún commit; los hará el propietario del repositorio.

### Código y datos nuevos

- `src/models/workReport.model.js`: añade el subdocumento `equipment_location` con `center`, `installation`, `machine` y `component`. El campo es opcional en el esquema para poder leer partes anteriores a la migración.
- `src/repository/workReport.repository.js`: comprueba la existencia del equipo y copia su ubicación al crear el parte. Al editar otros campos mantiene la copia original; si se cambia `equipment_id`, copia la ubicación del equipo nuevo. Si un parte antiguo carece de la copia, la completa al editarlo.
- `src/repository/equipment.repository.js`: antes de borrar un equipo, completa `equipment_location` en sus partes que aún no la tengan y comprueba que no quede ninguno sin ella. Después borra el equipo. Una imposibilidad de completar el histórico devuelve `409`, sin borrar el equipo. La ruta sigue reservada al admin.
- `src/controllers/equipment.controller.js`: corrige el JSDoc para describir el borrado real.
- `dataBase/scripts/01-seed.js`: los 62 partes importados en una base nueva incluyen su ubicación histórica desde el inicio.
- `dataBase/migrations/backfill-equipment-location.js` y `package.json`: incorporan `npm run db:backfill-equipment-location -- --dry-run` para inspección y `npm run db:backfill-equipment-location` para completar partes antiguos. La migración solo procesa documentos sin `equipment_location` y se puede repetir. Usa las variables de conexión del proyecto.
- `tests/equipmentReference.test.js`, `tests/equipmentDeletion.test.js` y `tests/permissions.test.js`: comprueban la copia al crear, su conservación o actualización al editar, el orden de completar antes de borrar y el rechazo del borrado si no se conserva el histórico y la conservación de autoría. El fixture de permisos incluye la ubicación histórica para representar un parte nuevo.
- `postman/maintenance.postman-collection.json`: sustituye la petición que esperaba `409` por el borrado admin del equipo de prueba, seguido de la consulta del parte histórico, que debe conservar `equipment_location` aunque `equipment_id` poblado sea `null`.
- `README.md` y `docs/memory.md`: explican el nuevo comportamiento, los comandos de migración, las respuestas y la limitación de datos históricos.

### Migración ejecutada y comprobaciones

Se ejecutó contra el MongoDB local de Docker, accediendo desde el Mac con `MONGO_HOST=127.0.0.1`. La simulación encontró **62 partes** sin ubicación y **0 equipos ausentes**. La ejecución completó **62 partes**, sin omisiones. Una segunda simulación encontró **0 pendientes**. No se borraron equipos ni partes anteriores durante la migración. La ubicación copiada corresponde al estado del equipo en el momento de migrar; si se editó antes, no es posible recuperar una ubicación anterior no registrada.

`npm test` terminó con **54 tests correctos en 11 archivos**, sin conectar a MongoDB. Una prueba real de la API confirmó registro y login de dos usuarios, login admin, `401` sin token, `403` para rutas admin o parte ajeno, creación de equipo y parte, borrado admin del equipo con `200`, lectura posterior del parte con `equipment_location` intacto y `equipment_id` poblado en `null`, borrado admin del autor con `author_username` intacto y token antiguo rechazado con `401`. Solo se usaron y limpiaron datos temporales de esa prueba. La colección de Postman se actualizó, pero no se ejecutó con su runner.

### Reversión y límite

Para volver al comportamiento anterior habría que restaurar los archivos de código, tests, Postman y documentación citados en esta sección. Los 62 subdocumentos añadidos a MongoDB permanecen como datos históricos inocuos aunque se restaure el código; quitarlos exigiría una operación de base de datos separada y deliberada. El seed nuevo solo afecta a bases inicializadas después de este cambio. Como el borrado y la creación de partes son operaciones separadas sin transacción, todavía puede haber una carrera si se realizan simultáneamente; queda indicada en la memoria como mejora futura.

## Unificación de los tests (28 de noviembre de 2026)

**Solicitud aprobada:** reunir en una sola carpeta los tests relevantes para los requisitos del bootcamp. No se ha hecho ningún commit.

- Los 11 archivos `*.test.js` de `_test_/` y `tests/`, junto con el auxiliar `helpers.js`, se trasladaron a `test/`. Se conservaron todas las pruebas: autenticación, roles y permisos, lógica de validación, errores, referencias e histórico. Ninguna necesita conectar con MongoDB.
- Los dos archivos llamados `permissions.test.js` recibieron nombres distintos: `test/ownerPermissions.test.js` para la función de autoría y `test/reportPermissions.test.js` para las rutas y el repositorio de partes. El contenido de las pruebas no cambió.
- `vitest.config.js` ahora busca expresamente `test/**/*.test.js`; `npm test` y `npm run test:watch` ejecutan solo esa carpeta.
- Las rutas de importación siguen funcionando porque las tres carpetas estaban al mismo nivel que `src/`. Las rutas antiguas citadas en secciones anteriores de este documento describen el estado de aquellos cambios y se conservan como historial.

Para revertir esta organización, mover los archivos a sus carpetas originales, devolver los dos nombres `permissions.test.js` y retirar `include` de `vitest.config.js`. No afecta a la API ni a MongoDB.

### Documentación de la carpeta única de tests

- `README.md`: indica que `npm test` y `npm run test:watch` usan `test/`, enlaza la carpeta y resume su cobertura.
- `docs/memory.md`: añade `test/` a la arquitectura y explica cómo la suite satisface el mínimo de tests unitarios del bootcamp.
- Solo cambia documentación; no hay datos de MongoDB que revertir. Para volver al texto anterior, retirar estas menciones de ambos documentos.
