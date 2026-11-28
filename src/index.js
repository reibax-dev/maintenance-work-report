/**
 * @fileoverview Configura Express, sus middlewares y rutas, y arranca la API tras conectar MongoDB.
 */

import { env } from "./config/env.js";
import cors from 'cors';
import express from 'express';
import connectDB from './config/db.js';
import cookieParser from "cookie-parser";
import router from "./routes/router.js";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";


const app = express();


//* Permite que el frontend (otro origen) llame a la API.
//* credentials: true → acepta cookies; por eso el origen tiene que ser concreto, no "*

app.use(cors({ origin: env.FRONTEND_URL, credentials: true }))
app.use(express.json());
app.use(cookieParser()); //* rellena req.cookie

app.use("/api", router);

// app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//* Siempre después de las rutas, y en este orden:
app.use(notFound);          //? ninguna ruta ha respondido → 404
app.use(errorHandler);      //? el último: recibe todos los errore

//* Primero la base de datos; si falla, connectDB detiene la aplicación
await connectDB();

//* Dentro del contenedor la API escucha en el 3000; APP_PORT es el puerto publicado en tu ordenador
app.listen(3000, () => {
  console.log(`API available atV /api (PORT 3000; PORT published by Docker: ${env.APP_PORT})`)});
