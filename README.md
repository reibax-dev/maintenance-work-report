# Maintenance Work Report

API de partes de mantenimiento eléctrico de una acería. Permite consultar qué intervención se hizo, en qué turno, sobre qué equipo y si hubo una parada. Proyecto individual de backend de The Bridge, escrito en JavaScript con Express y MongoDB.

**Para explorarla:** arranca los contenedores y consulta el catálogo. **Para entender el diseño:** lee la [memoria técnica](docs/memory.md), que explica el modelo de datos, los permisos y las pruebas pendientes.

## Puesta en marcha con Docker

Desde la raíz del repositorio, con Docker y Docker Compose disponibles, prepara tu configuración local.

```bash
cp .env.example .env
```

Completa los valores en `.env`. Esta combinación sirve para ejecutar la API y MongoDB juntos con Compose.

| Variable | Uso en desarrollo |
| --- | --- |
| `APP_HOST`, `APP_PORT` | Nombre del contenedor de la API y puerto publicado en tu ordenador. Por ejemplo, `maintenance-api` y `3004`. |
| `MONGO_HOST`, `MONGO_PORT` | Usa `mongo` y `27017` para que la API encuentre la base dentro de Docker. |
| `MONGO_DB`, `MONGO_AUTH_SOURCE` | Base de la aplicación, por ejemplo `maintenance_db`, y base de autenticación `admin`. |
| `MONGO_USER`, `MONGO_PASSWORD` | Credenciales locales con las que se inicializa MongoDB en el primer arranque. |
| `JWT_SECRET`, `FRONTEND_URL` | Clave privada para verificar tokens y origen permitido para el frontend, por ejemplo `http://localhost:5173`. |

```bash
docker compose up --build -d
docker compose ps
curl http://localhost:3004/api/equipment
```

Con el puerto del ejemplo, la última petición devuelve un objeto JSON con el catálogo en `data`. Para ver las intervenciones y los datos del equipo asociado, consulta `GET /api/workReport`. Para detener los servicios y conservar el volumen, ejecuta `docker compose down`.

## Datos para la primera consulta

Al inicializar un volumen vacío, MongoDB ejecuta el [script de carga](dataBase/scripts/01-seed.js). La muestra de 2013 contiene **69 equipos y 62 partes**. Cada parte conserva su propio identificador y varios trabajos pueden corresponder al mismo equipo. Una cuenta de archivo sin acceso al login identifica los registros históricos. Un volumen ya inicializado conserva sus datos al reiniciar.

## Desarrollo y pruebas

Para trabajar con Node en tu ordenador, instala las dependencias con `npm ci`. Puedes levantar solo la base con `docker compose up -d mongo`. En macOS, arranca la API con `MONGO_HOST=127.0.0.1 npm run dev` y consulta `http://localhost:3000/api/equipment`. Express escucha en el puerto 3000 cuando se ejecuta directamente.

| Comando | Para qué sirve |
| --- | --- |
| `npm start` | Arrancar la API con Node. |
| `npm run dev` | Reiniciarla al guardar cambios. |
| `npm test` | Ejecutar Vitest una vez. |
| `npm run test:watch` | Mantener Vitest en observación durante el desarrollo. |
| `npm run docs` | Generar documentación a partir de los comentarios JSDoc. |

**Estado de la entrega.** Los routers de equipos y partes están montados. Quedan pendientes el registro y el login operativos, la aplicación de los permisos a las rutas y los cuatro tests unitarios. Actualmente Vitest termina indicando que no encuentra archivos de prueba.
