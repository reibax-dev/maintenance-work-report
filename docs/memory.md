# Maintenance Work Report · Memoria técnica

En una acería, una máquina puede recibir varias intervenciones en un mismo turno. Para reconstruir su historial necesitamos identificar el equipo, conservar cada trabajo por separado y saber qué grupo lo realizó. Esas tres necesidades determinan cómo se guarda y se consulta un parte en esta API.

[Guía de arranque](../README.md) · [Modelo de datos](#3-modelo-de-datos) · [Rutas y respuestas](#6-rutas-y-respuestas) · [Pruebas](#7-pruebas)

## 1. Qué registra la API

Cada parte recoge fecha, turno, grupo responsable, parada, causa y descripción de un trabajo eléctrico ya realizado. El catálogo sitúa físicamente el equipo mediante centro, instalación, máquina y componente. El grupo responsable y la cuenta que introduce el parte son datos distintos: uno identifica al equipo de trabajo y la otra permite comprobar la autoría.

La muestra histórica incluye 62 partes y 69 equipos. Para el uso diario se prevén dos perfiles: el operario registra intervenciones y corrige las suyas; el administrador mantiene el catálogo y puede corregir cualquier parte. Los modelos y el CRUD están implementados. La integración de esos permisos con las rutas sigue pendiente.

## 2. Elección de MongoDB

La fecha, el turno, la causa y el texto se leen juntos al consultar un parte. Guardarlos en un documento permite recuperar la intervención completa en una consulta. Por otro lado, la misma máquina aparece en muchos partes y tiene una ubicación común. Una referencia al catálogo evita repetir sus cuatro campos en cada intervención.

Con SQL se podrían usar tres tablas y dos claves foráneas en la tabla de partes. Un `JOIN` reuniría los datos del equipo y de la cuenta. Las claves foráneas aportarían una garantía útil: la base rechazaría un identificador sin fila asociada. En MongoDB, `ref` indica a Mongoose qué colección consultar con `populate()`; la comprobación de que existe el equipo seleccionado corresponde a la aplicación y está pendiente al crear un parte.

## 3. Modelo de datos

```mermaid
erDiagram
    USER ||--o{ WORK_REPORT : registra
    EQUIPMENT ||--o{ WORK_REPORT : recibe
```

| Documento | Campos y decisiones |
| --- | --- |
| Usuario | `username` y `email` obligatorios, con índices únicos. El correo se normaliza a minúsculas. `role` admite `user` y `admin`, con `user` por defecto. `is_active` permite desactivar una cuenta. El hash se excluye de las consultas ordinarias y de la respuesta JSON. |
| Equipo | `center`, `installation` y `machine` son obligatorios. `component` puede quedar vacío. Un índice único compuesto identifica la combinación completa y permite repetir el nombre de una máquina en instalaciones diferentes. |
| Parte | `work_date`, `shift`, `responsible_group`, `had_downtime`, `cause` y `work_performed` describen la intervención. Los dos identificadores obligatorios son `equipment_id` y `created_by_user_id`. El propio `_id` identifica el parte. |

El esquema admite los turnos `manana`, `tarde` y `noche`, los grupos `1` a `5`, `D` y `JA`, y las causas `AVERIA_ELECTRICA` y `TRABAJO_ELECTRICO`. La parada se guarda como booleano y el texto del trabajo admite hasta 5.000 caracteres.

Los datos propios de la intervención quedan embebidos como campos del parte. Equipo y usuario son documentos independientes referenciados mediante `ObjectId`. Al listar partes, el repositorio selecciona la ubicación del equipo y el nombre de usuario del autor. [Esquemas](../src/models/) · [Consulta de partes](../src/repository/workReport.repository.js)

## 4. Recorrido de una petición

Al recibir `GET /api/workReport`, Express reconoce el prefijo `/api`, el router de partes selecciona el controlador y este pide los documentos al repositorio. El repositorio ejecuta la consulta con Mongoose y el controlador devuelve `{ "data": [...] }`.

| Carpeta | Responsabilidad |
| --- | --- |
| `src/config/` | Leer el entorno y establecer la conexión antes de abrir el puerto HTTP. |
| `src/routes/` y `src/controllers/` | Asociar métodos y URLs con funciones, validar los identificadores recibidos y preparar las respuestas. |
| `src/repository/` y `src/models/` | Consultar y guardar documentos, definir tipos, referencias, índices y validaciones. |
| `src/middlewares/` y `src/utils/` | Verificar tokens, comprobar roles, expresar permisos de autor y traducir errores a respuestas HTTP. |
| `dataBase/scripts/` | Inicializar las colecciones con una muestra repetible de datos históricos. |

## 5. Identidad y permisos

El middleware de autenticación lee el JWT de la cabecera Bearer o de la cookie, verifica la firma y asigna la identidad a `req.user`. El middleware de administrador comprueba el rol. Existe además una función para decidir si la cuenta es autora del recurso o administradora.

**Integración pendiente.** El registro público deberá recibir la contraseña, generar el hash con bcrypt y asignar `user` desde el servidor. El login deberá verificar las credenciales de una cuenta activa y emitir un JWT con caducidad. Para el primer administrador se prevé un script de configuración. Al crear un parte, el servidor deberá asignar su autor desde el token y proteger ese campo frente a cambios. Estas reglas todavía deben conectarse a las rutas de escritura.

## 6. Rutas y respuestas

Los prefijos montados son `/api/equipment` y `/api/workReport`. Ambos routers declaran listado, detalle, alta, actualización completa o parcial y borrado. Actualmente llaman directamente a los controladores. La tabla recoge el alcance acordado para la entrega y el acceso que falta aplicar.

| Método y ruta | Acceso previsto | Resultado esperado |
| --- | --- | --- |
| `POST /api/auth/register` | Público | `201`, datos públicos de la cuenta. Pendiente de montar. |
| `POST /api/auth/login` | Público | `200`, JWT. Pendiente de montar. |
| `POST /api/equipment` | Administrador | `201`, equipo creado con su identificador. |
| `GET /api/workReport` | Cuenta autenticada | `200`, lista de partes con equipo y autor. |
| `POST /api/workReport` | Cuenta autenticada | `201`, intervención registrada. |
| `PATCH /api/workReport/:id` | Autor o administrador | `200`, parte corregido. |
| `DELETE /api/workReport/:id` | Autor o administrador | `200`, confirmación con el identificador del parte. |

Los controladores distinguen un ID inválido (`400`) de un recurso inexistente (`404`). El manejador central contempla errores de validación, conflictos de unicidad (`409`) y fallos internos (`500`). Al integrar la seguridad, el acceso sin credenciales válidas deberá devolver `401` y una operación sin permiso, `403`.

## 7. Pruebas

Vitest está configurado. Al revisar la documentación, la ejecución terminó sin encontrar archivos de prueba. Los cuatro casos unitarios previstos se pueden ejecutar sin MongoDB.

| Caso | Comportamiento que interesa verificar |
| --- | --- |
| Administrador en una ruta restringida | El middleware llama a `next()`. |
| Operario en esa misma ruta | El middleware comunica un error `403`. |
| Parte con turno permitido | La validación acepta el valor del dominio. |
| Parte con turno desconocido | La validación impide guardar el dato. |

La comprobación de extremo a extremo incluirá dos cuentas de operario, un administrador y un equipo. Permitirá verificar que un operario modifica su propio parte, que se rechaza la edición de uno ajeno y que el administrador puede actuar sobre ambos.

## 8. Retos y soluciones

**Conservar dos trabajos sobre la misma máquina.** El histórico contiene 62 intervenciones sobre 52 equipos distintos. Deduplicar los partes por ubicación descartaba trabajos válidos. El seed identifica el equipo por su ubicación y cada intervención por su propio `_id` estable. Así puede repetirse la carga sin crear copias.

**Representar la autoría histórica.** El libro de 2013 recogía el grupo responsable, pero carecía de cuentas de aplicación. Una cuenta de archivo inactiva permite mantener la referencia obligatoria y distinguir la importación de los registros futuros. La carga se comprobó en dos ejecuciones simuladas con validación de los modelos. [Script de inicialización](../dataBase/scripts/01-seed.js)

## 9. Mejoras futuras

Una primera mejora sería filtrar los partes por equipo y turno para localizar las intervenciones de una máquina durante un relevo. Con más histórico, tendría sentido ordenar por fecha y paginar el listado. Para facilitar la entrega a otro equipo, se prevé exportar una colección de peticiones y documentar el contrato de la API con OpenAPI.
