import ResultadosTemporada from "../models/resultadosTemporadas.js";
import Piloto from "../models/pilotos.js";
import Temporada from "../models/temporadas.js";
import { Op } from "sequelize";

//GET 
export async function obtenerResultadosTemporadas() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const resultados = await ResultadosTemporada.findAll({
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: Temporada,
                    as: "temporada",
                    required: true
                }
            ]
        });

        // Retorno el resultado de la consulta.
        return resultados;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerResultadosTemporadaPorId(id) {
    try{
        const resultadoTemp = await ResultadosTemporada.findByPk(id);
        return resultadoTemp;
    }
    catch(error){
        console.error('Error en la BD al obtener la tabla: ResultadosTemporada', error);
    }
};

//GET POR FILTRO - cambiar por nombre de piloto el filtro y el service del front el getfiltrados!
export async function obtenerResultadosTemporadaPorFiltro(filtro){
    try {
        const resultados = await ResultadosTemporada.findAll({ 
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: Temporada,
                    as: "temporada",
                    required: true
                }
            ],
            where: {IdPiloto: {[Op.like]: `%${filtro.IdPiloto}%`}}
        }
        )
        return resultados
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: RESULTADOS TEMPORADA', error)
    }
}

//POST
export async function crearResultadosTemporada(data) {
    return ResultadosTemporada.create(data);
}

//PUT 
export async function actualizarResultadosTemp(id, data) {
    try{
        return ResultadosTemporada.update(data, { where: { idResultados: id } });
    }
    catch(error){
        console.log('ERROR AL ACTUALIZAR LA TABLA RESULTADOS TEMPORADA')
    }
}

//DELETE 
export async function eliminarResultadosTemp(id) {
    // Eliminar el Gran Premio
    const result = await ResultadosTemporada.destroy({ where: { idResultados: id } });
    // Retornar el resultado de la operación de eliminación
    return result;
    
}


