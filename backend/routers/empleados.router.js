import appExpress from "express";
import {
        obtenerEmpleados, 
        crearEmpleado,
        obtenerEmpleadoPorId,
        actualizarEmpleado, 
        eliminarEmpleado,  
        obtenerEmpleadosPorFiltro
     } from "../services/empleados.service.js";

const empleadosRouter = appExpress.Router();

// Obtener todos o filtrados los grandes premios
empleadosRouter.get("/", async (req, res, next) => {
    try {
        let empleados = null;
        
        if (Object.keys(req.query).length === 0){
            empleados = await obtenerEmpleados();
        }
        else{
            empleados = await obtenerEmpleadosPorFiltro(req.query)
        };
        res.json(empleados);
    }catch (err) {
        next(err);
    }
});

empleadosRouter.post("/", async (req, res, next) => {
    try {
        const empleado = await crearEmpleado(req.body);
        res
        .status(201) //Indica que fue creado
        .json(empleado);
    }
    catch (err) {
        next(err);
    }
});


empleadosRouter.get("/:id", async (req, res, next) => {
    try {
        const empleado = await obtenerEmpleadoPorId(req.params.id);
        if (empleado) {
            res.json(empleado);
        }
        else {
            res.status(404).send("empleado not found");
        }
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarEmpleado(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

empleadosRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarEmpleado(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default empleadosRouter;