import appExpress from "express";
import { obtenerTemporadas, obtenerTemporadaPorFiltro, crearTemporada, obtenerTemporadaPorId, eliminarTemporada, actualizarTemporada } from "../services/temporadas.service.js";

const temporadasRouter = appExpress.Router();

temporadasRouter.get("/", async (req, res, next) => {
    try {
        let temporadas = null;
        if (Object.keys(req.query).length === 0){
            temporadas = await obtenerTemporadas();
        }
        else {
            temporadas = await obtenerTemporadaPorFiltro(req.query)
        };
        res.json(temporadas);
    }
    catch (err) {
        next(err);
    }
});

temporadasRouter.post("/", async (req, res, next) => {
    try {
        const temporada = await crearTemporada(req.body);
        res
        .status(201) //Indica que fue creado
        .json(temporada);
    }
    catch (err) {
        next(err);
    }
});


temporadasRouter.get("/:id", async (req, res, next) => {
    try {
        const temporada = await obtenerTemporadaPorId(req.params.id);
        if (temporada) {
            res.json(temporada);
        }
        else {
            res.status(404).send("temporada not found");
        }
    }
    catch (err) {
        next(err);
    }
});

temporadasRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarTemporada(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

temporadasRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarTemporada(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default temporadasRouter;