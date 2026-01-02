import GranPremio from "../models/granPremios.js";
import Participacion from "../models/participaciones.js"
import Circuito from "../models/circuitos.js";
import Temporada from "../models/temporadas.js";
import { Op } from "sequelize";

//GET 
export async function obtenerGranPremios() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const granPremio = await GranPremio.findAll({
            include: [
                {
                    model: Temporada,
                    as: "temporada",
                    required: true
                },
                {
                    model: Circuito,
                    as: "circuito",
                    required: true
                }
            ]
        });
        // Retorno el resultado de la consulta.
        return granPremio;

    } catch (error) {
        console.error('Error en la BD: Al obtener la tabla: GRAN PREMIO', error);
    }
}; 

//GET BY ID 
export async function obtenerGranPremioPorId(id) {
    try{
        const granPremio = await GranPremio.findByPk(id);
        return granPremio;
    }
    catch(error){
        console.error('Error en la BD al obtener la tabla: GRAN PREMIO', error);
    }
}

//GET POR FILTRO: por nombre
export async function obtenerGranPremioPorFiltro(filtro){
    try {
        const gp = await GranPremio.findAll({ 
            include: [
                {
                    model: Temporada,
                    as: "temporada",
                    required: true
                },
                {
                    model: Circuito,
                    as: "circuito",
                    required: true
                }
            ],
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return gp
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: GRAN PREMIO', error)
    }
}

//POST
export async function crearGranPremio(data) {
        return GranPremio.create(data);
}

//PUT 
export async function actualizarGranPremio(id, data) {
    try{
        return GranPremio.update(data, { where: { idGP: id } });
    }
    catch(error){
        console.log('ERROR AL ACTUALIZAR LA TABLA GRAN PREMIO')
    }
}

//DELETE
export async function eliminarGranPremio(id) {
    try {
        // Buscar si hay participaciones asociadas
        const participacionesAsociadas = await Participacion.findOne({ where: { idGP: id } });
        
        // Si hay participaciones asociadas, lanzar un error
        if (participacionesAsociadas) {
            throw new Error("Cannot delete barrio with associated participaciones");
        }
        
        // Eliminar el Gran Premio
        const result = await GranPremio.destroy({ where: { idGP: id } });
        
        // Retornar el resultado de la operación de eliminación
        return result;
    } catch (error) {
        // Manejar el error y retornar un mensaje o lanzar nuevamente el error
        console.error(`Error deleting Gran Premio with idGP ${id}: ${error.message}`);
        throw error; // Puedes lanzar el error o retornar un objeto de error personalizado
    }
}

