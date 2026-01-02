import Circuito from "../models/circuitos.js";
import GranPremio from "../models/granPremios.js"; 
import { Op } from "sequelize";

//GET 
export async function obtenerCircuitos() {
    // Consulta a la base de datos para traer las filas de la tabla Circuitoes
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const circuitos = await Circuito.findAll();

        // Retorno el resultado de la consulta.
        return circuitos;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerCircuitoPorId(id) {
    try {
        const circuito = await Circuito.findByPk(id);
        return circuito;
    }
    catch(error){
        console.error('Error en la BD al obtener Circuito por ID:', error);
    }
}

//GET POR FILTRO: por nombre
export async function obtenerGranPremioPorFiltro(filtro){
    try {
        const circuito = await Circuito.findAll({ 
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return circuito
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: Circuito', error)
    }
};

//POST
export async function crearCircuito(data) {
    return Circuito.create(data);
}

//PUT 
export async function actualizarCircuito(id, data) {
    try {
        return Circuito.update(data, { where: { idCircuito: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }
    
}

//DELETE
export async function eliminarCircuito(id) {
    const granPremioAsociado = await GranPremio.findOne({ where: { idCircuito: id } });
    if (granPremioAsociado) {
        throw new Error("Cannot delete circuito with associated Gran Premio");
    }
    return Circuito.destroy({ where: { idCircuito: id } });
}

