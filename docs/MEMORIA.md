# Maintenance Work Report · Memoria técnica

En una fábrica, un mismo equipo puede recibir varias intervenciones en distintos turnos. Esta API permite registrar cada trabajo como un parte independiente y consultar el catálogo de equipos y el historial de intervenciones.

[Guía de arranque](../README.md)

## Índice

1. Descripción de la API
2. Por qué MongoDB
3. Modelo de datos
4. Arquitectura
5. Seguridad
6. Endpoints
7. Testing
8. Documentación de la API y del código
9. Entorno con Docker
10. Retos y soluciones
11. Mejoras futuras
12. Anexo: correspondencia con los requisitos

---

## 1. Descripción de la API

Un parte recoge fecha, turno, grupo responsable, si hubo parada, causa, trabajo realizado, equipo y autor. El grupo identifica a quienes hicieron el trabajo; la cuenta de usuario identifica a quien registró el parte en la aplicación. Hay tres entidades: usuarios, equipos y partes. Los roles son `user` y `admin`.

La muestra inicial de 2013 contiene 69 equipos y 62 partes. Cada intervención tiene su propio `_id`, aunque varias correspondan a la misma máquina.

## 2. Por qué MongoDB

Los datos de una intervención (fecha, turno, causa y descripción) se leen juntos, así que encajan en un documento. Los equipos y los usuarios existen por separado y pueden aparecer en muchos partes; se guardan como colecciones independientes y se referencian con `ObjectId`. Mongoose usa `populate()` para mostrar sus datos al consultar un parte.

Con SQL se podrían usar tablas `users`, `equipment` y `work_reports`, unidas mediante claves foráneas y `JOIN`. SQL garantizaría por sí mismo que un ID de equipo o usuario referenciado existe. MongoDB no impone esa integridad referencial: la API comprueba que el equipo exista antes de crear un parte o cambiar su `equipment_id`. Se eligió MongoDB para practicar documentos y referencias, aunque una base SQL también sería razonable para estas relaciones.

## 3. Modelo de datos

```mermaid
erDiagram
    USER ||--o{ WORK_REPORT : registra
    EQUIPMENT ||--o{ WORK_REPORT : recibe
```

| Colección | Campos y validaciones principales |
| --- | --- |
| `users` | `username` y `email` obligatorios y únicos; email en minúsculas; `password_hash` obligatorio y excluido de consultas normales y JSON; `role` limitado a `user` o `admin`. |
| `equipment` | `center`, `installation` y `machine` obligatorios; `component` opcional; índice único sobre la combinación de los cuatro campos. |
| `work_reports` | `work_date`, `shift`, `responsible_group`, `had_downtime`, `cause`, `work_performed`, `equipment_id` y `created_by_user_id` obligatorios; `author_username` y `equipment_location` guardan el nombre del autor y la ubicación del equipo del momento de creación. |

`shift` acepta `manana`, `tarde` o `noche`; `responsible_group` acepta `1` a `5`, `D` o `JA`; `cause` acepta `AVERIA_ELECTRICA` o `TRABAJO_ELECTRICO`. `work_performed` admite hasta 5.000 caracteres.

Los atributos de la intervención están **embebidos** como campos del parte porque solo tienen sentido dentro de él y se consultan juntos. El equipo y el usuario están **referenciados** porque son entidades independientes. Al crear un parte, la API copia el nombre actual del usuario a `author_username` y los campos `center`, `installation`, `machine` y `component` del equipo a `equipment_location`. Así conserva los datos del trabajo aunque el admin elimine después la cuenta o el equipo. Al editar otros campos del parte se mantienen ambas copias; si se cambia `equipment_id`, la ubicación se actualiza a la del nuevo equipo.

Los partes anteriores a esta función pueden carecer de esas copias. El borrado del usuario o equipo completa el dato que falte antes de eliminar el documento. También hay una migración repetible para completar `equipment_location` de forma anticipada. En ambos casos se usa el dato **actual** de la entidad: un nombre o una ubicación anterior que se cambió sin quedar registrada no se puede reconstruir. `populate()` muestra los datos actuales mientras existe la entidad; tras borrarla devuelve `null`, y las copias del parte siguen disponibles.

## 4. Arquitectura

Una petición a `GET /api/workReport` pasa por el router principal, el router de partes, el middleware de autenticación, el controlador y el repositorio. Este consulta Mongoose y el controlador responde con `{ "data": [...] }`.

| Carpeta | Responsabilidad |
| --- | --- |
| `src/config/` | Leer variables de entorno y conectar MongoDB antes de abrir el puerto HTTP. |
| `src/routes/` | Asociar métodos y URLs con middlewares y controladores. |
| `src/controllers/` | Interpretar peticiones, validar IDs de ruta y construir respuestas HTTP. |
| `src/repository/` | Consultar y modificar documentos y aplicar permisos de autor y comprobaciones de referencias. |
| `src/models/` | Definir esquemas Mongoose, índices, validaciones y referencias. |
| `src/middlewares/` | Verificar JWT, restringir acceso a admin y centralizar respuestas de error. |
| `src/utils/` | Función de permisos de autor y clase `HttpError`. |
| `test/` | Tests unitarios de Vitest y objetos simulados; no requiere conexión a MongoDB. |
| `dataBase/scripts/` | Cargar datos iniciales cuando MongoDB crea un volumen vacío. |
| `dataBase/migrations/` | Completar datos históricos de partes ya existentes sin recrear la base. |

La lógica de negocio se encuentra principalmente en `src/repository/` y `src/utils/`; .

## 5. Seguridad

`POST /api/auth.router/register` recibe `username`, `email`, `password` y `passwordRepeat`. Comprueba que las contraseñas coincidan y tengan al menos ocho caracteres, genera un hash bcrypt y fuerza `role: "user"`. El registro público no permite crear administradores. El seed crea una cuenta admin de demostración al inicializar una base nueva.

`POST /api/auth.router/login` pide **username y contraseña**. Tras verificar bcrypt entrega un JWT de 24 horas en `data.token` y en una cookie `httpOnly`. El middleware acepta `Authorization: Bearer <token>` o esa cookie, verifica la firma y busca la cuenta actual en MongoDB. Si fue borrada, devuelve `401`; toma el rol vigente de la cuenta, de modo que un cambio de rol no depende del rol antiguo del token.

Equipos y partes requieren autenticación. Cualquier cuenta autenticada puede crear equipos y partes. Solo un admin puede editar o borrar equipos y listar o borrar usuarios. Un usuario solo puede modificar o borrar sus propios partes; un admin puede hacerlo con todos. Los equipos no tienen un campo de propietario, por lo que crear un equipo no concede permiso para editarlo o borrarlo. El autor, `author_username` y `equipment_location` del parte se toman del servidor; no pueden elegirse ni cambiarse desde el body. El borrado de usuarios o equipos conserva los partes, pero la referencia poblada correspondiente queda en `null` tras eliminar la entidad. La cuenta de archivo de 2013 no puede iniciar sesión.

## 6. Endpoints

El prefijo real de autenticación es **`/api/auth.router`**. `A` significa cualquier cuenta autenticada.

| Método y ruta | Acceso | Respuesta principal |
| --- | --- | --- |
| `POST /api/auth.router/register` | Público | `201`, `{ data: usuario }` sin hash. |
| `POST /api/auth.router/login` | Público | `200`, `{ data: { token, user } }` y cookie. |
| `POST /api/auth.router/logout` | Público | `200`, confirma que se ha borrado la cookie. |
| `GET /api/auth.router/me` | A | `200`, usuario actual. |
| `GET /api/equipment` | A | `200`, lista de equipos. |
| `GET /api/equipment/:id` | A | `200`, equipo. |
| `POST /api/equipment` | A | `201`, equipo creado. |
| `PUT /api/equipment/:id`, `PATCH /api/equipment/:id` | Admin | `200`, equipo editado. |
| `DELETE /api/equipment/:id` | Admin | `200`, equipo borrado; partes y ubicación histórica conservados. |
| `GET /api/workReport` | A | `200`, lista de partes por fecha de trabajo, de la más reciente a la más antigua. |
| `GET /api/workReport/:id` | A | `200`, parte. |
| `POST /api/workReport` | A | `201`, parte creado. |
| `PUT /api/workReport/:id`, `PATCH /api/workReport/:id` | Autor o admin | `200`, parte editado. |
| `DELETE /api/workReport/:id` | Autor o admin | `200`, parte borrado. |
| `GET /api/users`, `GET /api/users/:id` | Admin | `200`, lista o detalle de usuarios. |
| `DELETE /api/users/:id` | Admin | `200`, usuario borrado; partes conservados. |

El manejador de errores central convierte ID de ruta inválido y validación Mongoose en `400`, falta de autenticación en `401`, falta de permisos en `403`, recurso inexistente en `404`, conflicto de unicidad o imposibilidad de completar el histórico antes de borrar en `409`, y fallos imprevistos en `500`. Un `equipment_id` mal formado al crear o editar parte devuelve `400`; uno bien formado que no existe devuelve `404`.

## 7. Testing

`npm test` ejecuta los archivos `test/**/*.test.js` con Vitest **sin conectarse a MongoDB**; `npm run test:watch` los observa mientras se edita. En la última revisión pasaron 60 tests en 13 archivos. Se prueban el middleware de autenticación y de admin con `req`, `res` y `next` simulados; la función propia `isOwnerOrAdmin`; turnos válidos e inválidos; manejo de errores; login, logout; autoría y borrado de usuarios; validación de referencias a equipos; y conservación de ubicación histórica antes del borrado. Las consultas necesarias se sustituyen con mocks. Estas pruebas cubren el mínimo del bootcamp de cuatro tests unitarios sin base de datos, incluidos autorización y lógica propia.

También se hizo una comprobación manual contra MongoDB: registro y login de dos usuarios y el admin, permisos `401/403`, creación y lectura de parte, borrado del equipo y del autor por admin, conservación de `equipment_location` y `author_username`, y rechazo del token del usuario borrado. Se limpiaron las cuentas, el equipo y el parte temporales. Las colecciones exportadas de [Postman](../postman/) permiten repetir la demostración; no se ejecutaron con el runner de Postman durante esa comprobación.

## 8. Documentación de la API y del código

### 8.1. Swagger (OpenAPI)

La ruta `/docs` no está activa. Las dependencias de Swagger están instaladas, pero la documentación interactiva queda como mejora futura.

### 8.2. JSDoc

El proyecto está escrito en **JavaScript**, con módulos ESM y archivos `.js`. Los comentarios JSDoc describen responsabilidades, parámetros y comportamientos. `npm run docs` genera la documentación HTML en `jsdoc/` a partir de `src/`, según `jsdoc.json`.

### 8.3. Postman

La carpeta [postman/](../postman/) contiene una colección general de permisos e histórico y otra de presentación con su entorno. Los scripts guardan tokens e identificadores para encadenar peticiones. Selecciona `baseUrl` según ejecutes con Docker (`http://localhost:3004/api`) o directamente con Node (`http://localhost:3000/api`).

## 9. Entorno con Docker

### 9.1. Servicios

| Servicio | Función | Puerto |
|---|---|---|
| `app` | API JavaScript con Node y Express | `APP_PORT` del host, hacia `3000` interno |
| `mongo` | MongoDB 8 y volumen persistente `mongo_data` | `MONGO_PORT`, normalmente `27017` |

Mongo Express está comentado en Compose. La API espera al healthcheck de MongoDB. El volumen conserva los datos al ejecutar `docker compose down`.

### 9.2. Conexión

`src/config/env.js` carga las variables y comprueba las obligatorias. `src/config/db.js` codifica las credenciales en la URI y conecta Mongoose antes de abrir el servidor. Dentro de Docker se usa `MONGO_HOST=mongo`; desde el ordenador, `127.0.0.1` con el puerto publicado.

### 9.3. Datos iniciales (seed)

`dataBase/scripts/01-seed.js` se ejecuta al inicializar un volumen vacío. Carga 69 equipos, 62 partes, una cuenta de archivo sin acceso y el administrador de demostración (`admin`, contraseña `administrador`, correo `admin@reibax.com`). Las contraseñas del seed están almacenadas como hashes. Reiniciar un volumen existente no repite la carga.

## 10. Retos y soluciones

**Varias intervenciones en la misma máquina.** No se deduplican partes por equipo: cada trabajo tiene su propio `_id`. El seed identifica el equipo por su ubicación y cada parte por su ID estable, evitando copias al reejecutar el script manualmente.

**Autoría de los partes importados.** El libro de 2013 no contenía cuentas de aplicación. El seed los asocia a una cuenta de archivo sin acceso al login. Los partes nuevos guardan el nombre del autor al crearse; antes de borrar un usuario, la API completa ese campo en sus partes antiguos.

**Integridad de la referencia a equipo.** Un `ObjectId` puede tener formato correcto sin señalar ningún documento. El repositorio comprueba la existencia del equipo antes de guardar un parte nuevo o cambiar su referencia.

**Histórico de equipos.** Los partes nuevos y el seed guardan una copia de la ubicación. Para una base ya existente, `npm run db:backfill-equipment-location -- --dry-run` informa de cuántos partes faltan y `npm run db:backfill-equipment-location` los completa. Antes de borrar un equipo, el repositorio completa las copias que todavía falten y verifica que ninguna quede vacía.

## 11. Mejoras futuras

- Filtrar partes por equipo, turno o fecha; añadir ordenación configurable y paginación.
- Publicar un contrato OpenAPI y una página Swagger. La ruta `/docs` no está activa.
- Reducir la posibilidad de una carrera entre la creación de un parte y el borrado simultáneo de su autor o equipo. En un despliegue concurrente, se necesitaría coordinar ambas operaciones.

## 12. Anexo: correspondencia con los requisitos

| Requisito | Dónde se cumple |
|---|---|
| Instalación, entorno, arranque y tests | `README.md` y `.env.example` |
| Memoria técnica | Este documento |
| Mongoose y validaciones | `src/models/` |
| Tres entidades y al menos dos colecciones | Usuarios, equipos y partes: tres colecciones |
| Referencias y datos embebidos | IDs con `populate()` y `equipment_location` |
| Registro, bcrypt y JWT | `auth.controller.js` |
| Roles y rutas admin | `auth.middleware.js` y routers |
| Modificación de recursos propios | `isOwnerOrAdmin` para partes; equipos editables solo por admin |
| Tres endpoints y dos de escritura | CRUD de equipos y partes |
| Separación de capas | Rutas, controladores, repositorios y modelos |
| Estados HTTP y errores centralizados | `error.middleware.js` |
| Cuatro tests sin base de datos | Suite Vitest en `test/`, autorización y lógica propia |
| Recomendado: Postman y JSDoc | `postman/`, comentarios y `npm run docs` |
| Recomendado: filtrado | Pendiente |
| Bonus: ordenación | Partes por `work_date` descendente |
| Bonus: Swagger y paginación | Pendientes |
