import * as usersServices from '../services/usersServices.js'

export const getObtenerTodosLosUsuarios = async (req, res, next) => {
    try {
        const resultUsuarios = await usersServices.getAllUsers();
        res.json(resultUsuarios)
    } catch (err) {
        // res.status(500).json({error: err.Message})
        return next(err);
    }
}

export const getObtenerPorEmail = async (req, res,next) => {
    try {
        const {email} = req.params;
        const resultPorEmail = await usersServices.getUserByEmail(email);
        res.json(resultPorEmail)
    } catch (err) {
        // res.status(500).json({error: err.Message})
        return next(err);
    }
}

export const getObtenerPorNombre = async (req, res, next) => {
    try {
        const {nombre} = req.params;
        const resultPorNombre = await usersServices.getBuscarNombre(nombre);
        res.json(resultPorNombre)
    } catch (err) {
        // res.status(500).json({error: err.Message})
        return next(err);
    }
}

export const postCrearUsuario = async(req,res, next) =>{
    try{
        const {nombre, documento, carnet, email, contrasenia } = req.body;
        
        const newUser = await usersServices.postCrearUsuario(nombre, documento, carnet, email, contrasenia);

        res.json(newUser)
    } catch (err) {
        return next(err)
    }
}

export const putModificarUser = async(req, res, next) => {
    try {
            const { nombre, documento, carnet, email, contrasenia} = req.body;
    
            const { id_usuario } = req.params;
    
            const usuario = [nombre, documento, carnet, email, contrasenia, id_usuario];
    
            const updatedUser = await usersServices.actualizarUsuario(usuario)
    
            res.json(updatedUser);
    
        } catch(err) {
            return next(err)
        }
}

export const deleteUser = async(req, res, next) => {
    try {
        const { id_usuario} = req.params;

        const resultDeleteUser = await usersServices.eliminarUsuario(id_usuario)

        res.json(resultDeleteUser)
    } catch (error) {
        return next(err)
    }
}