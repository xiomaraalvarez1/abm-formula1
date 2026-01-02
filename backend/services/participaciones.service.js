import Participacion from "../models/participaciones.js";
import Piloto from "../models/pilotos.js";
import GranPremio from "../models/granPremios.js";
import { Op } from "sequelize"

//GET 
export async function obtenerParticipaciones() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const participaciones = await Participacion.findAll({
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: GranPremio,
                    as: "GP",
                    required: true
                }
            ]
        });

        // Retorno el resultado de la consulta.
        return participaciones;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID
export async function obtenerParticipacionPorId(id) {
    try{
        const participacion = await Participacion.findByPk(id);
        return participacion;
    }
    catch(error){
        console.error('Error en la BD al obtener la tabla: Participacion', error);
    }
}

//GET POR FILTRO- FILTRAR POR NOMBRE PILOTO DESP Y CAMBIAR EL SERVICE DEL FRONT!
export async function obtenerParticipacionPorFiltro(filtro){
    try {
        const part = await Participacion.findAll({ 
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: GranPremio,
                    as: "GP",
                    required: true
                }
            ],
            where: {idPiloto: {[Op.like]: `%${filtro.idPiloto}%`}}
        }
        )
        return part
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: PARTICIPACION', error)
    }
}

//POST 
export async function crearParticipacion(data) {
    return Participacion.create(data);
}

//PUT 
export async function actualizarParticipacion(id, data) {
    try{
        return Participacion.update(data, { where: { idParticipacion: id } });
    }
    catch(error){
        console.log('ERROR AL ACTUALIZAR LA TABLA PARTICIPACION')
    }
}

//DELETE 
export async function eliminarParticipacion(id) {
    // Eliminar la Participacion
    const result = await Participacion.destroy({ where: { idParticipacion: id } });
    // Retornar el resultado de la operación de eliminación
    return result;
    
}
