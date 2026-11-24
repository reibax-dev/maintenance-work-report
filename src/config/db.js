
import mongoose from 'mongoose';
import {env} from "../dataBase/env.js";


//* encodeURIComponent : si la contraseña contiene caracteres especiales ( @ , : , / , ? , # ...), MongoDB interpretarámal la URI. Codificar usuario y contraseña evita ese problema y es una práctica recomendada en cualquier cadena de conexión

/**
 *! Construye la cadena de conexión a partir de las variables del .env.
 *
 ** encodeURIComponent: por si el usuario o la contraseña tienen caracteres especiales (@, :, /...).
 *
 * @returns {string} Por ejemplo: mongodb://user:1234@bugpedia-mongo:27017/bugpedia?authSource=admin
 */

const buildMongoUri = () => {
const user = encodeURIComponent(MONGO_USER);
const password = encodeURIComponent(MONGO_PASSWORD);
return `mongodb://${user}:${password}@${MONGO_HOST}:${MONGO_PORT}/${MONGO_DB}?authSource=${MONGO_AUTH_SOURCE}`;
};

/**
 *! Conecta a MongoDB una sola vez al arrancar. Si no puede, detiene la aplicación (process.exit).
 *
 * @returns {Promise<void>}
 */

const connectDB = async () => {
    try {
await mongoose.connect(buildMongoUri());

console.log(`Connect to MongoDB (${MONGO_DB}@${MONGO_HOST})`);
} catch (error) {
console.error('Error de connection:', error.message); 
process.exit(1);
}
};
export default connectDB;