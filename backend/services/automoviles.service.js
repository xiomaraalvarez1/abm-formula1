import { Op } from "sequelize";
import Automovil from "../models/automoviles.js";
import Equipo from "../models/equipos.js";

//GET 
export async function obtenerAutomoviles() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const automoviles = await Automovil.findAll({
            include: [
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                }
            ]
        });

        // Retorno el resultado de la consulta.
        return automoviles;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerAutomovilPorId(id) {
    try {
        const automovil = await Automovil.findByPk(id);
        return automovil;
    }
    catch(error){
        console.error('Error en la BD al obtener Automovil por ID:', error);
    }
}

//GET POR FILTRO: por modelo
export async function obtenerAutomovilesPorFiltro(filtro){
    try {
        const auto = await Automovil.findAll({ 
            include: [
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                }
            ],
            where: {modelo: {[Op.like]: `%${filtro.modelo}%`}}
        }
        )
        return auto
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: Automovil', error)
    }
}

//POST 
export async function crearAutomovil(data) {
    return Automovil.create(data);
}

//PUT
export async function actualizarAutomovil(id, data) {
    try {
        return Automovil.update(data, { where: { idAutomovil: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }    
}

//DELETE
export async function eliminarAutomovil(id) {
    return Automovil.destroy({ where: { idAutomovil: id } });
}

