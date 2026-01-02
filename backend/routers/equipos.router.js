import appExpress from "express";
import {
        obtenerEquipos, 
        crearEquipo, 
        obtenerEquipoPorId, 
        actualizarEquipo,
        eliminarEquipo, 
        obtenerEquipoPorFiltro
     } from "../services/equipos.service.js";

const equiposRouter = appExpress.Router();

// Obtener todos o filtrados los grandes premios
equiposRouter.get("/", async (req, res, next) => {
    try {
        let equipos = null;

        if (Object.keys(req.query).length === 0){
            equipos = await obtenerEquipos();
        }
        else {
            equipos = await obtenerEquipoPorFiltro(req.query)
        }; 
        res.json(equipos);
    }catch (err) {
        next(err);
    }
});

equiposRouter.post("/", async (req, res, next) => {
    try {
        const equipo = await crearEquipo(req.body);
        res
        .status(201) //Indica que fue creado
        .json(equipo);
    }
    catch (err) {
        next(err);
    }
});

equiposRouter.get("/:id", async (req, res, next) => {
    try {
        const equipo = await obtenerEquipoPorId(req.params.id);
        if (equipo) {
            res.json(equipo);
        }
        else {
            res.status(404).send("equipo not found");
        }
    }
    catch (err) {
        next(err);
    }
});

equiposRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarEquipo(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

equiposRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarEquipo(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default equiposRouter;