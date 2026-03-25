import express from 'express';

import usersRouter from './routes/usersRouter.js'

//Importamos el middleware de manejador de errors
import { errorHandler } from './Middlewares/errorHandler.js';

import dotenv from 'dotenv'
dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('¡Hola, mundo UNICAES! El servidor esta funcionando correctamente.');
});

app.use('/users', usersRouter)

app.use(errorHandler);

app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor corriendo en http://localhost:${process.env.PORT || 3000}`)
})