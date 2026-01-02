import Temporada from "../models/temporadas.js";
import ResultadosTemporada from "../models/resultadosTemporadas.js";
import GranPremio from "../models/granPremios.js";
import { Op } from "sequelize";

//GET
export async function obtenerTemporadas() {
    // Consulta a la base de datos para traer las filas de la tabla Temporadaes
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const temporadas = await Temporada.findAll();

        // Retorno el resultado de la consulta.
        return temporadas;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET POR FILTRO por año
export async function obtenerTemporadaPorFiltro(filtro){
    try {
        const temp = await Temporada.findAll({ 
            where: {anio: filtro.anio}
        }
        )
        return temp
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: TEMPORADA', error)
    }
}

// POST
export async function crearTemporada(data) {
    return Temporada.create(data);
}
// export async function getTemporadas (req, res) {
//     try{
//         const temporadas = await Temporada.findAll();
//         res.json(temporadas)
//     }
//     catch(error){
//         console.log(error)
//         res
//            .status(500)
//            .json( {error: 'Error en la BD...'})
//     }
// }

//GET BY ID
export async function obtenerTemporadaPorId(id) {
    try {
        const temporada = await Temporada.findByPk(id);
        return temporada;
    }
    catch(error){
        console.error('Error en la BD al obtener Temporada por ID:', error);
    }
}

// PUT
export async function actualizarTemporada(id, data) {
    try {
        return Temporada.update(data, { where: { idTemporada: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }
    
}

//DELETE
export async function eliminarTemporada(id) {
    const resultadoAsociado = await ResultadosTemporada.findOne({ where: { idTemporada: id } });
    const granPremioAsociado = await GranPremio.findOne({ where: { idTemporada: id } });
    if (resultadoAsociado) {
        throw new Error("Cannot delete temporada with associated resultado temporada");
    }
    if (granPremioAsociado) {
        throw new Error("Cannot delete temporada with associated gran premio");
    }
    return Temporada.destroy({ where: { idTemporada: id } });
}