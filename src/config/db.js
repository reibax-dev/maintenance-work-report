/**
 * @fileoverview Construye la conexión a MongoDB con las variables de entorno y conecta Mongoose.
 */

import mongoose from 'mongoose';
import {env} from "./env.js";


//

/**
 *! Construye la cadena de conexión a partir de las variables del .env.
 ** encodeURIComponent : si la contraseña contiene caracteres especiales ( @ , : , / , ? , # ...), MongoDB interpretarámal la URI. Codificar usuario y contraseña evita ese problema y es una práctica recomendada en cualquier cadena de conexión
 *
 *
 * @returns {string} 
 */

const buildMongoUri = () => {
const user = encodeURIComponent(env.MONGO_USER);
const password = encodeURIComponent(env.MONGO_PASSWORD);
return `mongodb://${user}:${password}@${env.MONGO_HOST}:${env.MONGO_PORT}/${env.MONGO_DB}?authSource=${env.MONGO_AUTH_SOURCE}`;
};

/**
 *! Conecta a MongoDB una sola vez al arrancar. Si no puede, detiene la aplicación (process.exit).
 *
 * @returns {Promise<void>}
 */

const connectDB = async () => {
    try {
await mongoose.connect(buildMongoUri());

console.log(`Connect to MongoDB (${env.MONGO_DB}@${env.MONGO_HOST})`);
} catch (error) {
console.error('Connection Error:', error.message); 
process.exit(1);
}
};
export default connectDB;
