# Maintenance Work Report · Memoria técnica

En una acería, un mismo equipo puede recibir varias intervenciones en distintos turnos. Esta API permite registrar cada trabajo como un parte independiente y consultar el catálogo de equipos y el historial de intervenciones.

[Guía de arranque](../README.md) · [Cambios y reversión](cambios-permisos.md)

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
| `work_reports` | `work_date`, `shift`, `responsible_group`, `had_downtime`, `cause`, `work_performed`, `equipment_id` y `created_by_user_id` obligatorios; `author_username` como copia del nombre del autor en los partes nuevos. |

`shift` acepta `manana`, `tarde` o `noche`; `responsible_group` acepta `1` a `5`, `D` o `JA`; `cause` acepta `AVERIA_ELECTRICA` o `TRABAJO_ELECTRICO`. `work_performed` admite hasta 5.000 caracteres.

Los atributos de la intervención están **embebidos** como campos del parte porque solo tienen sentido dentro de él y se consultan juntos. El equipo y el usuario están **referenciados** porque son entidades independientes. Al crear un parte, la API copia el nombre actual del usuario a `author_username`; así puede seguir mostrándolo si un admin elimina esa cuenta. En partes anteriores sin ese campo, el borrado del usuario lo rellena antes de eliminarlo. Si el usuario cambió de nombre antes de ese momento, el nombre anterior no puede reconstruirse.

La ubicación del equipo **no se copia** en el parte: `populate()` muestra la ubicación actual. Editar un equipo cambia lo que muestran los partes antiguos. Por ello, `DELETE /api/equipment/:id` está bloqueado con `409` hasta que se conserve una ubicación histórica.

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
| `dataBase/scripts/` | Cargar datos iniciales cuando MongoDB crea un volumen vacío. |

La lógica de negocio se encuentra principalmente en `src/repository/` y `src/utils/`; este proyecto no tiene una carpeta `services/` independiente.

## 5. Seguridad y roles

`POST /api/auth.router/register` recibe `username`, `email`, `password` y `passwordRepeat`. Comprueba que las contraseñas coincidan y tengan al menos ocho caracteres, genera un hash bcrypt y fuerza `role: "user"`. El registro público no permite crear administradores. El seed crea una cuenta admin de demostración al inicializar una base nueva.

`POST /api/auth.router/login` pide **username y contraseña**. Tras verificar bcrypt entrega un JWT de 24 horas en `data.token` y en una cookie `httpOnly`. El middleware acepta `Authorization: Bearer <token>` o esa cookie, verifica la firma y busca la cuenta actual en MongoDB. Si fue borrada, devuelve `401`; toma el rol vigente de la cuenta, de modo que un cambio de rol no depende del rol antiguo del token.

Equipos y partes requieren autenticación. Solo un admin crea o edita equipos y lista o borra usuarios. Un usuario puede crear partes y solo él o un admin pueden modificar o borrar los suyos. El autor y `author_username` se toman del servidor; no pueden elegirse ni cambiarse desde el body. El borrado de usuarios conserva los partes, pero la referencia poblada `created_by_user_id` queda en `null` tras eliminar la cuenta. La cuenta de archivo de 2013 no puede iniciar sesión.

## 6. Endpoints y respuestas

El prefijo real de autenticación es **`/api/auth.router`**. `A` significa cualquier cuenta autenticada.

| Método y ruta | Acceso | Respuesta principal |
| --- | --- | --- |
| `POST /api/auth.router/register` | Público | `201`, `{ data: usuario }` sin hash. |
| `POST /api/auth.router/login` | Público | `200`, `{ data: { token, user } }` y cookie. |
| `POST /api/auth.router/logout` | Público | `200`, confirma que se ha borrado la cookie. |
| `GET /api/auth.router/me` | A | `200`, usuario actual. |
| `GET /api/equipment` | A | `200`, lista de equipos. |
| `GET /api/equipment/:id` | A | `200`, equipo. |
| `POST /api/equipment` | Admin | `201`, equipo creado. |
| `PUT /api/equipment/:id`, `PATCH /api/equipment/:id` | Admin | `200`, equipo editado. |
| `DELETE /api/equipment/:id` | Admin | `409`: borrado bloqueado para conservar el histórico. |
| `GET /api/workReport` | A | `200`, lista de partes. |
| `GET /api/workReport/:id` | A | `200`, parte. |
| `POST /api/workReport` | A | `201`, parte creado. |
| `PUT /api/workReport/:id`, `PATCH /api/workReport/:id` | Autor o admin | `200`, parte editado. |
| `DELETE /api/workReport/:id` | Autor o admin | `200`, parte borrado. |
| `GET /api/users`, `GET /api/users/:id` | Admin | `200`, lista o detalle de usuarios. |
| `DELETE /api/users/:id` | Admin | `200`, usuario borrado; partes conservados. |

El manejador de errores central convierte ID de ruta inválido y validación Mongoose en `400`, falta de autenticación en `401`, falta de permisos en `403`, recurso inexistente en `404`, conflicto de unicidad o borrado bloqueado en `409`, y fallos imprevistos en `500`. Un `equipment_id` mal formado al crear o editar parte devuelve `400`; uno bien formado que no existe devuelve `404`.

## 7. Testing

`npm test` ejecuta Vitest **sin conectarse a MongoDB**. En la última revisión pasaron 49 tests en 10 archivos. Se prueban el middleware de autenticación y de admin con `req`, `res` y `next` simulados; la función propia `isOwnerOrAdmin`; turnos válidos e inválidos; manejo de errores; login, logout; autoría y borrado de usuarios; y validación de referencias a equipos. Las consultas necesarias se sustituyen con mocks.

También se hizo una comprobación manual contra MongoDB: registro y login de dos usuarios y el admin, permisos `401/403`, creación y lectura de parte, borrado del autor por admin, conservación de `author_username` y rechazo del token del usuario borrado. Se limpiaron las cuentas y el parte temporales. El resultado está detallado en [cambios-permisos.md](cambios-permisos.md). Las colecciones exportadas de [Postman](../postman/) permiten repetir la demostración; no se ejecutaron con el runner de Postman durante esa comprobación.

## 8. Retos y soluciones

**Varias intervenciones en la misma máquina.** No se deduplican partes por equipo: cada trabajo tiene su propio `_id`. El seed identifica el equipo por su ubicación y cada parte por su ID estable, evitando copias al reejecutar el script manualmente.

**Autoría de los partes importados.** El libro de 2013 no contenía cuentas de aplicación. El seed los asocia a una cuenta de archivo sin acceso al login. Los partes nuevos guardan el nombre del autor al crearse; antes de borrar un usuario, la API completa ese campo en sus partes antiguos.

**Integridad de la referencia a equipo.** Un `ObjectId` puede tener formato correcto sin señalar ningún documento. El repositorio comprueba la existencia del equipo antes de guardar un parte nuevo o cambiar su referencia.

## 9. Mejoras futuras

- Guardar la ubicación del equipo en cada parte en el momento de la intervención, migrar el histórico y después decidir si habilitar el borrado de equipos.
- Filtrar partes por equipo, turno o fecha; ordenar y paginar los resultados.
- Publicar un contrato OpenAPI y una página Swagger. La ruta `/docs` no está activa.
- Reducir la posibilidad de una carrera entre la creación de un parte y el borrado simultáneo de su autor. En un despliegue concurrente, se necesitaría coordinar ambas operaciones.
