# Memoria de Maintenance Work Report

Proyecto individual de backend para The Bridge Bootcamp.

**Estado actual:** memoria de diseño. Los esquemas, las rutas, los permisos y los tests descritos aquí quedan pendientes de implementar y verificar.

## 1. Descripción de la API

Maintenance Work Report es una API REST en Node.js y Express para registrar trabajos de mantenimiento eléctrico ya realizados. Cada parte recoge qué se hizo, cuándo, en qué equipo y quién lo registró. El catálogo permite identificar el equipo mediante su centro, instalación, máquina y componente.

El sistema tiene tres entidades: usuarios (`User`), equipos (`Equipment`) y partes de trabajo (`WorkReport`). Un operario puede consultar partes, registrar un trabajo y corregir o borrar los partes que haya creado. Un administrador puede dar de alta equipos y corregir o borrar cualquier parte. El grupo responsable indica quién hizo el trabajo y se guarda aparte de la cuenta que registra el parte.

## 2. Por qué MongoDB

MongoDB permite guardar cada parte en un documento con la fecha, el turno, el grupo, la parada, la causa y el texto que normalmente se consultan juntos. Mongoose permite definir sus tipos, valores obligatorios y opciones válidas en el esquema de la aplicación.

Cada parte almacenará los identificadores del equipo y del autor. La API usará `populate()` cuando necesite mostrar los datos relacionados. Antes de asociar un equipo, comprobará que exista.

SQL sería una alternativa razonable porque los campos son estables y las relaciones tienen reglas claras. Con PostgreSQL, cada parte sería una fila. Las claves foráneas garantizarían que el equipo y el autor existieran, y una consulta con `JOIN` recuperaría sus datos. Con MongoDB, la aplicación comprobará la existencia de las referencias.

## 3. Modelo de datos

Cada documento tendrá un `_id` de tipo `ObjectId`.

| Modelo | Campos y validaciones previstas |
| --- | --- |
| `User` | `username` y `email` obligatorios y con índices únicos. `password_hash` obligatorio y privado. `role` con `enum` de `user` y `admin`, con `user` por defecto. `is_active` booleano, activo por defecto. |
| `Equipment` | `center`, `installation` y `machine` obligatorios, con longitud máxima. `component` opcional, vacío por defecto. Índice único compuesto para centro, instalación, máquina y componente. `is_active` booleano, activo por defecto. |
| `WorkReport` | `work_date` obligatoria. `shift` admite `manana`, `tarde` o `noche`. `responsible_group` admite `1`–`5`, `D` o `JA`. `cause` admite `AVERIA_ELECTRICA` o `TRABAJO_ELECTRICO`. `had_downtime` es un booleano obligatorio. `work_performed` es texto obligatorio con límite de longitud. `original_ot` es opcional y único cuando se informa. `equipment_id` y `created_by_user_id` son referencias obligatorias. |

El parte guarda directamente los datos del trabajo porque se leen con él. La ubicación se guarda dentro de `Equipment` porque describe al equipo. En este alcance no se prevén arrays de subdocumentos. La tercera entidad se cubre con una tercera colección relacionada.

```mermaid
erDiagram
    USER ||--o{ WORK_REPORT : registra
    EQUIPMENT ||--o{ WORK_REPORT : figura_en
```

`WorkReport.equipment_id` referencia a `Equipment` y `WorkReport.created_by_user_id` referencia a `User`. Un equipo y un usuario tienen identidad propia y pueden aparecer en varios partes. El listado de partes usará `populate()` para incluir la ubicación del equipo y el nombre de usuario del autor.

## 4. Arquitectura

Express gestionará las peticiones HTTP y los repositorios accederán a MongoDB mediante Mongoose.

| Capa | Responsabilidad prevista |
| --- | --- |
| `src/index.js` y `src/config/` | Configurar Express, leer variables de entorno, conectar con MongoDB y arrancar el servidor. |
| `src/routes/` | Definir métodos y URLs, y aplicar los middlewares de autenticación y rol. |
| `src/controllers/` | Leer los datos de la petición, llamar a la lógica correspondiente y devolver JSON con el estado HTTP. |
| `src/services/` | Implementar la lógica de autenticación y las reglas de negocio, como validar un parte o comprobar su autoría. |
| `src/repositories/` | Consultar y modificar documentos con Mongoose. |
| `src/models/` | Definir esquemas, validaciones, índices y referencias. |
| `src/middlewares/` | Verificar el JWT, restringir rutas por rol y transformar los errores de la API en respuestas JSON. |
| `tests/` | Probar el middleware de autorización y la lógica de negocio sin conectar con MongoDB. |

La configuración de ejemplo documentará `PORT`, `MONGODB_URI` y `JWT_SECRET`. Las credenciales reales se guardarán en el entorno local. El README recogerá la instalación, el arranque y cómo ejecutar `npm test`.

## 5. Seguridad

1. El registro público recibe `username`, `email` y `password`. El servidor genera un hash con bcrypt y asigna el rol `user`. La primera cuenta `admin` se crea mediante un script de configuración.
2. El login comprueba la contraseña con bcrypt. Si es válida y la cuenta está activa, devuelve un JWT con caducidad.
3. Para acceder a una ruta privada, el cliente envía `Authorization: Bearer <token>`. El middleware verifica el token, carga la cuenta activa e identifica su rol. El middleware de rol exige `admin` para crear equipos.
4. Al crear un parte, la API asigna `created_by_user_id` a partir de la identidad autenticada. Al editar o borrar, permite la operación al autor o a un administrador. Una lista de campos editables protege el identificador del parte y su autor.
5. Las respuestas de usuarios y las relaciones cargadas con `populate()` solo incluyen los campos públicos.

## 6. Endpoints previstos

La entrega prevé dos rutas públicas de autenticación y cinco rutas de negocio. Las respuestas usarán JSON.

| Método y ruta | Quién puede usarla | Respuesta de éxito |
| --- | --- | --- |
| `POST /api/auth/register` | Público | `201` con los datos públicos de la cuenta nueva. |
| `POST /api/auth/login` | Público | `200` con el JWT. |
| `POST /api/equipment` | Administrador | `201` con el equipo creado y su `_id`, que se puede usar al registrar un parte. |
| `GET /api/workReport` | Usuario autenticado | `200` con la lista de partes y los datos seleccionados de sus equipos y autores. |
| `POST /api/workReport` | Usuario autenticado | `201` con el parte creado. |
| `PATCH /api/workReport/:id` | Autor o administrador | `200` con el parte actualizado. |
| `DELETE /api/workReport/:id` | Autor o administrador | `200` con el identificador del parte borrado. |

El manejador centralizado devolverá `400` para campos o identificadores inválidos, `401` para credenciales o tokens inválidos o ausentes, `403` si la cuenta carece de permiso y `404` cuando el identificador sea válido pero el recurso solicitado no exista. Los errores inesperados devolverán un mensaje genérico con `500`.

## 7. Testing

Se prevé usar Vitest y ejecutar los tests con `npm test`. El middleware de rol se probará con `req`, `res` y `next` simulados. La validación se probará como función pura. Ninguno de estos casos necesita una conexión a MongoDB.

| Caso previsto | Qué comprueba |
| --- | --- |
| Un `admin` solicita una ruta restringida | El middleware llama a `next`. |
| Un `user` solicita esa misma ruta | El middleware deniega la operación con `403`. |
| Se valida un parte con un turno permitido | La regla acepta el valor. |
| Se valida un parte con un turno desconocido | La regla rechaza el valor. |

Durante la verificación manual se probará el flujo de registro, login, alta de equipos y CRUD de partes. Se comprobará que un operario puede editar y borrar un parte propio, que recibe `403` al intentarlo sobre uno ajeno y que un administrador puede hacerlo sobre cualquier parte. La memoria se actualizará con los casos realmente ejecutados y sus resultados.

## 8. Retos y soluciones

Un reto de diseño es evitar que un parte apunte a un equipo inexistente. Antes de guardar el parte, la API comprobará el formato de `equipment_id` y consultará si el equipo existe.

Otro reto es garantizar la autoría del parte. El servidor asignará el autor a partir de la cuenta autenticada y comprobará el permiso al editar o borrar. Este apartado se completará durante el desarrollo con las incidencias encontradas y cómo se resolvieron.

## 9. Mejoras futuras

- Añadir `GET /api/equipment` para consultar el catálogo, incorporar la edición y baja lógica de equipos y añadir la gestión de cuentas.
- Añadir filtros por turno, fecha o equipo, por ejemplo `GET /api/workReport?shift=noche`.
- Añadir JSDoc a controladores, servicios y middlewares y exportar una colección de Postman o Thunder Client.
- Incorporar paginación y ordenación al listado cuando aumente el número de partes.
- Recuperar las vistas EJS como panel opcional, con los mismos permisos que la API.
