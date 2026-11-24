
import mongoose from 'mongoose';
import {env} from "./env.js";
// const {
// MONGO_HOST,
// MONGO_PORT,
// MONGO_USER,
// MONGO_PASSWORD,
// MONGO_DB,
// MONGO_AUTH_SOURCE
// } = process.env;

//* encodeURIComponent : si la contraseña contiene caracteres especiales ( @ , : , / , ? , # ...), MongoDB interpretarámal la URI. Codificar usuario y contraseña evita ese problema y es una práctica recomendada en cualquier cadena de conexión

const buildMongoUri = () => {
const user = encodeURIComponent(MONGO_USER);
const password = encodeURIComponent(MONGO_PASSWORD);
return `mongodb://${user}:${password}@${MONGO_HOST}:${MONGO_PORT}/${MONGO_DB}?authSource=${MONGO_AUTH_SOURCE}`;
};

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