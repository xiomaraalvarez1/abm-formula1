import Piloto from "../models/pilotos.js";
import Contrato from "../models/contratos.js"
import Participacion from "../models/participaciones.js";
import ResultadosTemporada from "../models/resultadosTemporadas.js"
import { Op } from "sequelize";

//GET 
export async function obtenerPilotos() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.
    try {
        // Realizo la consulta a la base de datos.
        const pilotos = await Piloto.findAll();

        // Retorno el resultado de la consulta.
        return pilotos;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerPilotoPorId(id) {
    try{
        const piloto = await Piloto.findByPk(id);
        return piloto;
    }
    catch(error){
        console.error('Error en la BD al obtener la tabla: PILOTO', error);
    }
}

//GET POR FILTRO, por nombre piloto
export async function obtenerPilotoPorFiltro(filtro){
    try {
        const piloto = await Piloto.findAll({ 
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return piloto
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: PILOTO', error)
    }
}

//POST
export async function crearPiloto(data) {
    return Piloto.create(data);
}



//DELETE 
export async function eliminarPiloto(id) {
    try {
        // Buscar si hay contratos asociadas
        const contratosAsociadas = await Contrato.findOne({ where: { idPiloto: id } });
        const participacionAsociada = await Participacion.findOne({ where: { idPiloto: id}})
        const resultadosTemporada = await ResultadosTemporada.findOne({ where: {idPiloto: id}})
        
        // Si hay contratos asociadas, lanzar un error
        if (contratosAsociadas) {
            throw new Error("Cannot delete barrio with associated contratos");
        }
        if (participacionAsociada){
            throw new Error("Cannot delete barrio with associated participacion")
        }
        if (resultadosTemporada) {
            throw new Error("Cannot delete barrio with associated resultadosTemporada")
        }
        
        // Eliminar el Piloto
        const result = await Piloto.destroy({ where: { idPiloto: id } });
        
        // Retornar el resultado de la operación de eliminación
        return result;
    } catch (error) {
        // Manejar el error y retornar un mensaje o lanzar nuevamente el error
        console.error(`Error deleting Piloto with idPiloto ${id}: ${error.message}`);
        throw error; // Puedes lanzar el error o retornar un objeto de error personalizado
    }
}

// PUT
export async function actualizarPiloto(id, data) {
  try {
    return await Piloto.update(
      {
        nombre: data.nombre,
        apellido: data.apellido,
        nacionalidad: data.nacionalidad,
        fechaNacimiento: data.fechaNacimiento
      },
      {
        where: { idPiloto: id }
      }
    );
  } catch (error) {
    console.error("Error en la BD al actualizar piloto:", error);
    throw error;
  }
}


