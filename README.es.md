# Maintenance Work Report

API de partes de mantenimiento eléctrico de una acería, desarrollada con Node.js, Express, MongoDB y Mongoose. Registra intervenciones por equipo, fecha, turno y grupo responsable. Hay dos roles: `user` y `admin`.

La [memoria técnica](docs/MEMORIA.md) explica el modelo de datos, la arquitectura, los permisos y las decisiones del proyecto. 

## Proyecto en JavaScript

Esta API tiene una única versión en JavaScript con módulos ESM.

## Por dónde empezar

1. Sigue el arranque rápido de este README.
2. Importa las colecciones de `postman/` para probar la API.
3. Consulta la [memoria técnica](docs/MEMORIA.md) para entender el diseño.

## Requisitos

- Node.js y npm para ejecutar la API directamente o sus tests.
- Docker y Docker Compose para ejecutar la API y MongoDB juntos.

## Arranque rápido

Desde la raíz del repositorio:

```bash
cp .env.example .env
```

El ejemplo ya usa **`MONGO_HOST=mongo`**, el nombre del servicio de MongoDB dentro de Docker. Revisa `APP_PORT` (puerto publicado, `3004` en el ejemplo), `MONGO_PORT` (`27017`), `MONGO_DB`, `MONGO_USER`, `MONGO_PASSWORD`, `MONGO_AUTH_SOURCE` (`admin`), `JWT_SECRET` y `FRONTEND_URL`. Los valores de `.env.example` son solo para desarrollo local; usa credenciales y secreto propios fuera de una demo.

```bash
docker compose up --build -d
docker compose ps
```

La API estará en `http://localhost:3004/api` . **Equipos y partes requieren autenticación**; una petición sin token recibe `401`.

### Primera consulta con `curl`

En una base nueva, el seed crea la cuenta de demostración `admin` con contraseña inicial `administrador`. Inicia sesión:

```bash
curl -X POST http://localhost:3004/api/auth.router/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"administrador"}'
```

Copia el valor de `data.token` de la respuesta. Después ejecuta:

```bash
TOKEN='<pega-aqui-el-token>'
curl http://localhost:3004/api/equipment -H "Authorization: Bearer $TOKEN"
curl http://localhost:3004/api/workReport -H "Authorization: Bearer $TOKEN"
```

La primera petición devuelve el catálogo en `{ "data": [...] }`; la segunda, los partes con sus referencias de equipo y autor, ordenados por fecha del trabajo de la más reciente a la más antigua. En una base ya inicializada, el seed no se vuelve a ejecutar y la cuenta admin debe existir previamente. Para detener los servicios conservando los datos: `docker compose down`.

## Registro y roles

Una persona nueva se registra con `username`, `email`, `password` y `passwordRepeat` en `POST /api/auth.router/register`. El servidor cifra la contraseña con bcrypt y asigna siempre el rol `user`. El login usa **nombre de usuario y contraseña**,  y devuelve un JWT válido durante 24 horas. El administrador inicial se crea en el [seed](dataBase/scripts/01-seed.js); no puede obtenerse el rol `admin` mediante el registro público.

Una cuenta autenticada puede consultar y crear equipos y partes, y modificar o borrar sus propios partes. Solo `admin` puede editar o borrar equipos; también puede modificar cualquier parte y listar o borrar usuarios. Al borrar un equipo, los partes conservan la ubicación registrada en `equipment_location`, aunque `equipment_id` poblado pase a `null`.

## Ejecución directa y tests

```bash
npm ci
docker compose up -d mongo
MONGO_HOST=127.0.0.1 npm run dev
```

Con Node en tu ordenador, la API escucha en `http://localhost:3000/api` y MongoDB debe ser accesible en `127.0.0.1:27017`. La variable `APP_PORT` indica el puerto publicado por Docker y no cambia el puerto interno de Express. Para `curl` o Postman en este modo, usa el puerto `3000` en lugar de `3004`.

| Comando | Uso |
| --- | --- |
| `npm start` | Arranca la API con Node. |
| `npm run dev` | Reinicia la API al cambiar archivos. |
| `npm test` | Ejecuta con Vitest los archivos `test/**/*.test.js`, sin MongoDB. |
| `npm run test:watch` | Mantiene Vitest en observación sobre `test/`. |
| `npm run db:backfill-equipment-location -- --dry-run` | Cuenta los partes antiguos sin ubicación histórica, sin cambiarlos. |
| `npm run db:backfill-equipment-location` | Completa la ubicación histórica de esos partes usando el equipo actual. |
| `npm run docs` | Genera JSDoc del código; no habilita una ruta `/docs`. |

Todas las pruebas están en [test/](test/), incluido `helpers.js` con objetos simulados para middleware y controladores. Cubren autenticación, autorización, validaciones, errores y conservación del histórico. En la última revisión pasaron **60 tests en 13 archivos**. Para una comprobación manual con Postman, importa la [colección general](postman/maintenance.postman-collection.json) o la [colección de presentación](postman/presentacion.postman_collection.json) junto con su [entorno](postman/presentacion.postman_environment.json). Ambas usan `http://localhost:3004/api` por defecto; cambia `baseUrl` a `http://localhost:3000/api` si arrancas con `npm start`.

## Datos iniciales

MongoDB ejecuta [dataBase/scripts/01-seed.js](dataBase/scripts/01-seed.js) solo al inicializar un volumen vacío. Carga **69 equipos y 62 partes** de la muestra de 2013, una cuenta de archivo que no puede iniciar sesión y el administrador de demostración. Cada parte tiene su propio identificador; varios partes pueden referirse al mismo equipo. No borres el volumen para repetir el seed si quieres conservar tus datos.

Si la base ya tenía partes antes de incorporar `equipment_location`, ejecuta la migración de la tabla anterior con la misma configuración de MongoDB que usa la API. Desde el Mac con el MongoDB de Docker publicado: `MONGO_HOST=127.0.0.1 npm run db:backfill-equipment-location`. La migración es repetible: solo actualiza los partes a los que les falta ese campo. Usa la ubicación **actual** del equipo, por lo que no puede reconstruir ubicaciones anteriores si el equipo se editó antes de migrar.

## Estructura del repositorio

```text
maintenance-work-report/
├── README.md
├── docs/MEMORIA.md
├── src/
│   ├── index.js
│   ├── config/
│   ├── routes/api/
│   ├── controllers/
│   ├── repository/
│   ├── models/
│   ├── middlewares/
│   └── utils/
├── test/
├── dataBase/
│   ├── scripts/
│   └── migrations/
├── postman/
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── vitest.config.js
├── jsdoc.json
└── package.json
```
.
