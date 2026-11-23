
import cors from "cors";
import dotenv from "dotenv";
import 'dotenv/config';
import express from 'express';
import connectDB from './db/connection.js';

const app = express();
await connectDB();
app.listen(3000, () => console.log('Servidor en el puerto 3000'));

dotenv.config();

const PORT  =   process.env.PORT || process.env.APP_PORT || 3000; //*  Docker define PORT=3000 (mapeado a 3003); en local se usa APP_PORT



    //! Librerias de Express
//* Middlewares

app.use(cors());
app.use(express.json());            //* Permite leer el body de los POST json
app.use(express.urlencoded());      //* Permite leer el body de los POST en formularios

app.use(express.static("public"));  //* Carpeta con el contenido estatico de css

app.set("views", "./src/views");     //* Carpeta donde se guardan las vistas
app.set("view engine", "ejs");      //* Motor que se va a utilizar

app.use("/", router);

async function startServer () {
    const maxAttempts = 5;
    let attempts = maxAttempts; 
    while (attempts) {
        attempts--; 
    try {
        await sequelize.authenticate();
        console.log("Connection Data Base OK");
        app.listen(PORT, () => {
            console.log("Application is running")
        }) 
        break;
    } catch (error) {
        console.error(`ATTEMPTS ${ maxAttempts - attempts } CANNOT CONNECT DATA BASE`);

    }
    
    await new Promise ((resolve, reject) => setTimeout ( () => {resolve()}, 5000));  //* crear una nueva promesa que se resolverá cuando termine el Timeout y espero a esa promesa y sino vuelve a intentarlo hasta que se teminen los intentos
    }
    if (attempts === 0) {
        console.error(`CANNOT CONNECT DATA BASE IN ${maxAttempts} ATTEMPTS`)
        process.exit(1);    //* Devuelve 1 si la aplicacion ha fallado
    }
};

startServer ();


