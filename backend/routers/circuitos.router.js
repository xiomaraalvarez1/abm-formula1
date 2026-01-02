import appExpress from "express";
import { obtenerCircuitos, crearCircuito, actualizarCircuito, eliminarCircuito, obtenerCircuitoPorId, obtenerGranPremioPorFiltro } from "../services/circuitos.service.js";

const circuitosRouter = appExpress.Router();

// Obtener todos o filtrados los circuitos
circuitosRouter.get("/", async (req, res, next) => {
    try {
        let circuitos = null;

        if (Object.keys(req.query).length === 0){
            circuitos = await obtenerCircuitos();
        }
        else{
            circuitos = await obtenerGranPremioPorFiltro(req.query)
        }; 

        res.json(circuitos);
    }
    catch (err) {
        next(err);
    }
});

// Crear un nuevo circuito
circuitosRouter.post("/", async (req, res, next) => {
    try {
        const circuito = await crearCircuito(req.body);
        res
        .status(201) //Indica que fue creado
        .json(circuito);
    }
    catch (err) {
        next(err);
    }
});

// Obtener un circuito por ID
circuitosRouter.get("/:id", async (req, res, next) => {
    try {
        const circuito = await obtenerCircuitoPorId(req.params.id);
        if (circuito) {
            res.json(circuito);
        }
        else {
            res.status(404).send("circuito not found");
        }
    }
    catch (err) {
        next(err);
    }
});

// Actualizar un circuito por ID
circuitosRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarCircuito(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

// Eliminar un circuito por ID
circuitosRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarCircuito(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default circuitosRouter;