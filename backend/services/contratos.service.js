import Contratos from "../models/contratos.js";
import Piloto from "../models/pilotos.js";
import Equipo from "../models/equipos.js";
import { Op } from "sequelize";

//GET 
export async function obtenerContratos() {
    // Consulta a la base de datos para traer las filas de la tabla automoviles
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const contratos = await Contratos.findAll({
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                }
            ]
        });

        // Retorno el resultado de la consulta.
        return contratos;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerContratoPorId(id) {
    try {
        const contratos = await Contratos.findByPk(id);
        return contratos;
    }
    catch(error){
        console.error('Error en la BD al obtener Contratos por ID:', error);
    }
}

//GET POR FILTRO: por nombre
export async function obtenerContratosPorFiltro(filtro){
    try {
        const contrato = await Contrato.findAll({ 
            include: [
                {
                    model: Piloto,
                    as: "piloto",
                    required: true
                },
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                }
            ],
            where: {idContrato: {[Op.like]: `%${filtro.idContrato}%`}}
        }
        )
        return contrato
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: Contrato', error)
    }
}



//POST
export async function crearContrato(data) {
    return Contratos.create(data);
}

//PUT 
export async function actualizarContrato(id, data) {
    try {
        return Contratos.update(data, { where: { idContrato: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }
    
}

//DELETE
export async function eliminarContrato(id) {
    return Contratos.destroy({ where: { idContrato: id } });
}

