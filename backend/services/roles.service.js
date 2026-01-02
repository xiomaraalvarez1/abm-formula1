import Rol from "../models/roles.js";
import Empleados from "../models/empleados.js"
import { Op } from "sequelize";

//GET
export async function obtenerRoles() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const roles = await Rol.findAll();

        // Retorno el resultado de la consulta.
        return roles;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET POR FILTRO (por nombre rol)
export async function obtenerRolPorFiltro(filtro){
    try {
        const rol = await Rol.findAll({ 
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return rol
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: ROL', error)
    }
}

//GET BY ID 
export async function obtenerRolPorId(id) {
    try{
        const rol = await Rol.findByPk(id);
        return rol;
    }
    catch(error){
        console.error('Error en la BD al obtener la tabla: ROL', error);
    }
}

//POST 
export async function crearRol(data) {
    return Rol.create(data);
}

//PUT 
export async function actualizarRol(id, data) {
    try{
        return Rol.update(data, { where: { idRol: id } });
    }
    catch(error){
        console.log('ERROR AL ACTUALIZAR LA TABLA ROL')
    }
}

//DELETE 
export async function eliminarRol(id) {
    try {
        // Buscar si hay Empleadoses asociadas
        const empleadosesAsociadas = await Empleados.findOne({ where: { idRol: id } });
        // Si hay Empleadoses asociadas, lanzar un error
        if (empleadosesAsociadas) {
            throw new Error("Cannot delete barrio with associated Empleadoses");
        }
        // Eliminar el Gran Premio
        const result = await Rol.destroy({ where: { idRol: id } });
        
        // Retornar el resultado de la operación de eliminación
        return result;
    } catch (error) {
        // Manejar el error y retornar un mensaje o lanzar nuevamente el error
        console.error(`Error deleting Rol with idRol ${id}: ${error.message}`);
        throw error; // Puedes lanzar el error o retornar un objeto de error personalizado
    }
}


