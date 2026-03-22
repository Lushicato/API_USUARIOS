import { pool } from "../db.js";

export const getAllUsers = async (req, res) => {
    try{

        const result = await pool.query('SELECT * FROM doc.usuarios');

        res.json(result.rows);
    }

    catch (err) {
        res.status(500).json({error: err.message});
    }
};

export const getUserByEmail = async (req, res) => {
    const {email} = req.params;
    try{
        const result = await pool.query('SELECT * FROM doc.usuarios WHERE email = $1', [email]);
        res.json(result.rows);
    } catch(err) {
        res.status(500).json({ error: err.message});
    }
};

export const getBuscarNombre = async (nombre) => {
    
    const buscar = `%${nombre}%`

    const result = await pool.query(
        "SELECT * FROM doc.usuarios WHERE nombre LIKE $1", [buscar]
    );
    return result.rows;
}

export const postCrearUsuario = async (nombre, documento, carnet, email, contrasenia) => {
    try {
        const query = `INSERT INTO doc.usuarios
                (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
                VALUES ($1, $2, $3, $4, $5, 'n', null, 'A') RETURNING *;`

        const result = await pool.query(query, [nombre, documento, carnet, email, contrasenia]);

        return result.rows[0];
    } catch (err) {
        throw err;
    }
}

export const actualizarUsuario = async (usuario) => {
    const query = `UPDATE doc.usuarios
        SET nombre=$1, documento=$2, carnet=$3, email=$4, contrasenia=$5
        WHERE id_usuario=$6
        RETURNING *;`;

    try {
        const result = await pool.query(query, usuario);
        // Solo retornamos la primera fila (el usuario actualizado)
        return result.rows[0]; 
    } catch (err) {
        // Lanzamos el error para que la ruta lo atrape en el catch
        throw err; 
    }
};

export const eliminarUsuario = async (id_usuario) => {
    try {
        // Verificamos si el usuario existe
        const usuarioAEliminar = await pool.query('SELECT * FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

        // Si no existe, lanzamos un error
        if (usuarioAEliminar.rowCount === 0) throw new Error('Usuario no encontrado');

        // Si existe, ejecutamos la sentencia DELETE
        const result = await pool.query('DELETE FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

        // Confirmamos la eliminación
        return { message: 'Usuario eliminado correctamente', usuario: usuarioAEliminar.rows[0] };
    } catch (err) {
        return { error: err.message };
    }
};