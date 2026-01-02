import appExpress from "express";
import { obtenerAutomoviles, crearAutomovil, obtenerAutomovilPorId, actualizarAutomovil, eliminarAutomovil, obtenerAutomovilesPorFiltro } from "../services/automoviles.service.js";

const automovilesRouter = appExpress.Router();

//Obtener todos o filtrados los Automoviles 
automovilesRouter.get("/", async (req, res, next) => {
    try {
        let automoviles = null;

        if (Object.keys(req.query).length === 0) {
            automoviles = await obtenerAutomoviles();
        }
        else{
            automoviles = await obtenerAutomovilesPorFiltro(req.query)
        };

        res.json(automoviles);
    }
    catch (err) {
        next(err);
    }
});


//Crear un nuevo Automovil 
automovilesRouter.post("/", async (req, res, next) => {
    try {
        const automovil = await crearAutomovil(req.body);
        res
        .status(201) //Indica que fue creado
        .json(automovil);
    }
    catch (err) {
        next(err);
    }
});

// Obtener un Automovil por ID
automovilesRouter.get("/:id", async (req, res, next) => {
    try {
        const automovil = await obtenerAutomovilPorId(req.params.id);
        if (automovil) {
            res.json(automovil);
        }
        else {
            res.status(404).send("automovil not found");
        }
    }
    catch (err) {
        next(err);
    }
});

// Actualizar un Automovil por ID
automovilesRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarAutomovil(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

// Eliminar un Automovil por ID
automovilesRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarAutomovil(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default automovilesRouter;
