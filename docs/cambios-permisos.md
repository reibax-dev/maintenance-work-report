# Permisos del catálogo y los partes

Los routers de equipos y partes verifican el JWT antes de ejecutar sus controladores. Una petición sin credenciales válidas recibe `401`. El control de administrador solo se aplica después de identificar la cuenta.

| Recurso | Operaciones | Acceso |
| --- | --- | --- |
| Equipos | GET de lista o detalle | Cuenta autenticada |
| Equipos | POST, PUT, PATCH y DELETE | Administrador |
| Partes | GET de lista o detalle, POST | Cuenta autenticada |
| Partes | PUT, PATCH y DELETE | Autor del parte o administrador |

## Autoría

En el alta, el repositorio asigna `created_by_user_id` desde `req.user._id`. En edición, acepta fecha, turno, grupo, parada, causa, descripción y equipo. El identificador, el autor y la fecha de creación quedan fuera de los campos editables, incluso para el administrador.

El repositorio lee el autor guardado antes de actualizar o borrar. Un operario que intenta modificar un parte ajeno recibe `403`. Si el identificador tiene formato inválido, el controlador devuelve `400`. Si tiene formato válido y el parte no existe, devuelve `404`.

## Comprobación

Ejecuta `npm test -- tests/permissions.test.js`. Las pruebas cubren la ausencia de token, ambos roles, la asignación del autor, el rechazo de escrituras ajenas y la edición y el borrado autorizados. Las operaciones de Mongoose se simulan para ejecutar las pruebas sin MongoDB. El registro y la emisión de tokens corresponden al flujo de autenticación.
