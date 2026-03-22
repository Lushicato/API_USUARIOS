import { Router } from 'express';

import { actualizarUsuario, getAllUsers, getBuscarNombre, getUserByEmail, postCrearUsuario, eliminarUsuario} from '../services/usersServices.js';

const router = Router();

router.get('/', getAllUsers);

router.get('/buscarPorEmail/:email', getUserByEmail);

router.get('/buscarPorNombre/:nombre', async (req, res) => {
    const {nombre} = req.params;
    try{
        const allUsersByName = await getBuscarNombre(nombre);
        res.json(allUsersByName);
    } catch (err) {
        res.status(500).json({ error: err.message});
    }
});

router.post('/', async (req, res) => {
    try{
        const {nombre, documento, carnet, email, contrasenia } = req.body;

        const newUser = await postCrearUsuario(nombre, documento, carnet, email, contrasenia);

        res.status(201).json(newUser)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.put('/:id_usuario', async (req, res) => {
    try {
        const { nombre, documento, carnet, email, contrasenia} = req.body;

        const { id_usuario } = req.params;

        const usuario = [nombre, documento, carnet, email, contrasenia, id_usuario];

        const updatedUser = await actualizarUsuario(usuario)

        res.status(201).json(updatedUser);

    } catch(err) {
        res.status(500).json({ error: err.message});
    }
});

// Ruta para eliminar un usuario (DELETE /users/:id_usuario)
router.delete('/:id_usuario', async (req, res) => {
    try {
        // Extraemos el id_usuario de los parámetros de la URL
        const { id_usuario } = req.params;

        // Llamamos al servicio que maneja la eliminación en la BD
        const result = await eliminarUsuario(id_usuario);

        // Respondemos con el resultado de la eliminación
        res.status(200).json(result);
    } catch (err) {
        // Si hay error, respondemos con un mensaje de error
        res.status(500).json({ error: err.message });
    }
});

export default router;