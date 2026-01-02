import Empleado from "../models/empleados.js";
import Equipo from "../models/equipos.js";
import Rol from "../models/roles.js";
import { Op } from "sequelize";

//GET 
export async function obtenerEmpleados() {
    // Consulta a la base de datos para traer las filas de la tabla empleadoes
    // como objetos y retornar ese conjunto como un vector JSON.

    try {
        // Realizo la consulta a la base de datos.
        const empleados = await Empleado.findAll({
            include: [
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                },
                {
                    model: Empleado,
                    as: "jefe",
                    required: false
                },
                {
                    model: Rol,
                    as: "rol",
                    required: true
                }
            ]
        });

        // Retorno el resultado de la consulta.
        return empleados;
    } catch (error) {
        console.error('Error en la BD:', error);
    }
}

//GET BY ID 
export async function obtenerEmpleadoPorId(id) {
    try {
        const empleado = await Empleado.findByPk(id);
        return empleado;
    }
    catch(error){
        console.error('Error en la BD al obtener empleado por ID:', error);
    }
}

//GET POR FILTRO: por nombre
export async function obtenerEmpleadosPorFiltro(filtro){
    try {
        const empleado = await Empleado.findAll({ 
            include: [
                {
                    model: Equipo,
                    as: "equipo",
                    required: true
                },
                {
                    model: Empleado,
                    as: "jefe",
                    required: false
                },
                {
                    model: Rol,
                    as: "rol",
                    required: true
                }
            ],
            where: {nombre: {[Op.like]: `%${filtro.nombre}%`}}
        }
        )
        return empleado
    }
    catch(error) {
        console.error('Error en la BD al obtener la tabla: Empleado', error)
    }
}

//POST
export async function crearEmpleado(data) {
    return Empleado.create(data);
}

//PUT
export async function actualizarEmpleado(id, data) {
    try {
        return Empleado.update(data, { where: { idEmpleado: id } });
    }
    catch(error){
        console.error('Error en la BD al actualizar:', error);
    }
    
}

//DELETE
export async function eliminarEmpleado(id) {
    const empleadoAsociado = await Empleado.findOne({ where: { idJefe: id } });
    if (empleadoAsociado) {
        throw new Error("Cannot delete Jefe");
    }
    return Empleado.destroy({ where: { idEmpleado: id } });
}