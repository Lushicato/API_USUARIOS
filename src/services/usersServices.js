import { pool } from "../db.js";

import bcrypt from "bcryptjs";

export const getAllUsers = async () => {

    const result = await pool.query('SELECT * FROM doc.usuarios');

    return result.rows;
};

export const getUserByEmail = async (email) => {

        const result = await pool.query('SELECT * FROM doc.usuarios WHERE email = $1', [email]);
        return result.rows;
};

export const getBuscarNombre = async (nombre) => {
    
    const buscar = `%${nombre}%`

    const result = await pool.query(
        "SELECT * FROM doc.usuarios WHERE nombre LIKE $1", [buscar]
    );
    return result.rows;
}

export const postCrearUsuario = async (nombre, documento, carnet, email, contrasenia) => {
    const SALT_ROUNDS = 10;

    const salt = bcrypt.genSaltSync(SALT_ROUNDS);

    const contraseniaHashed = bcrypt.hashSync(contrasenia, salt)

        const query = `INSERT INTO doc.usuarios
                (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
                VALUES ($1, $2, $3, $4, $5, 'n', null, 'A') RETURNING *;`

        const result = await pool.query(query, [nombre, documento, carnet, email, contraseniaHashed]);

        return result.rows[0];
}

export const actualizarUsuario = async (usuario) => {
    const query = `UPDATE doc.usuarios
        SET nombre=$1, documento=$2, carnet=$3, email=$4, contrasenia=$5
        WHERE id_usuario=$6
        RETURNING *;`;

        const result = await pool.query(query, usuario);
        // Solo retornamos la primera fila (el usuario actualizado)
        return result.rows[0]; 
};

export const eliminarUsuario = async (id_usuario) => {
        // Verificamos si el usuario existe
        const usuarioAEliminar = await pool.query('SELECT * FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

        // Si no existe, lanzamos un error
        if (usuarioAEliminar.rowCount === 0) throw new Error('Usuario no encontrado');

        // Si existe, ejecutamos la sentencia DELETE
        const result = await pool.query('DELETE FROM doc.usuarios WHERE id_usuario=$1', [id_usuario]);

        // Confirmamos la eliminación
        return { message: 'Usuario eliminado correctamente', usuario: usuarioAEliminar.rows[0] };
};