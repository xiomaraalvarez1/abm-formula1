import Equipo from "../models/equipos.js";
import Empleado from "../models/empleados.js";
import Contrato from "../models/contratos.js";
import Automovil from "../models/automoviles.js";
import { Op } from "sequelize";

//GET 
export async function obtenerEquipos() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const equipos = await Equipo.findAll();

        // Retorno el resultado de la consulta.
        return equipos;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET POR FILTRO: por nombre
export async function obtenerEquipoPorFiltro(filtro){
    try {
        const equipo = await Equipo.findAll({ 
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return equipo
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: Equipo', error)
    }
}

//GET BY ID 
export async function obtenerEquipoPorId(id) {
    try {
        const equipo = await Equipo.findByPk(id);
        return equipo;
    }
    catch(error){
        console.error('Error en la BD al obtener equipo por ID:', error);
    }
}

//POST
export async function crearEquipo(data) {
    return Equipo.create(data);
}

//PUT 
export async function actualizarEquipo(id, data) {
    try {
        return Equipo.update(data, { where: { idEquipo: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }
    
}

//DELETE
export async function eliminarEquipo(id) {
    const contratoAsociado = await Contrato.findOne({ where: { idEquipo: id } });
    const empleadoAsociado = await Empleado.findOne({ where: { idEquipo: id } });
    const automovilAsociado = await Automovil.findOne({ where: { idEquipo: id } });
    if (contratoAsociado) {
        throw new Error("Cannot delete equipo with associated contrato");
    }
    if (empleadoAsociado) {
        throw new Error("Cannot delete equipo with associated empleado");
    }
    if (automovilAsociado) {
        throw new Error("Cannot delete equipo with associated automovil");
    }
    return Equipo.destroy({ where: { idEquipo: id } });
}