import express from "express";
import {
    obtenerGranPremios,
    crearGranPremio,
    obtenerGranPremioPorId,
    actualizarGranPremio,
    eliminarGranPremio,
    obtenerGranPremioPorFiltro
} from "../services/granPremios.service.js";

const granPremiosRouter = express.Router();

// Obtener todos o filtrados los grandes premios
granPremiosRouter.get("/", async (req, res, next) => {
    try {
        let granPremios = null;

        if (Object.keys(req.query).length === 0){
            granPremios = await obtenerGranPremios();
        }
        else {
            granPremios = await obtenerGranPremioPorFiltro(req.query)
        };
        res.json(granPremios);
    } catch (err) {
        next(err);
    }
});

// Crear un nuevo gran premio
granPremiosRouter.post("/", async (req, res, next) => {
    try {
        const granPremio = await crearGranPremio(req.body);
        res.status(201).json(granPremio); // Indica que fue creado
    } catch (err) {
        next(err);
    }
});

// Obtener un gran premio por ID
granPremiosRouter.get("/:id", async (req, res, next) => {
    try {
        const granPremio = await obtenerGranPremioPorId(req.params.id);
        if (!granPremio) {
            return res.status(404).json({ message: "Gran Premio no encontrado" });
        }
        res.json(granPremio);
    } catch (err) {
        next(err);
    }
});

// Actualizar un gran premio por ID
granPremiosRouter.put("/:id", async (req, res, next) => {
    try {
        const granPremio = await actualizarGranPremio(req.params.id, req.body);
        if (!granPremio) {
            return res.status(404).json({ message: "Gran Premio no encontrado" });
        }
        res.sendStatus(204);;
    } catch (err) {
        next(err);
    }
});

// Eliminar un gran premio por ID
granPremiosRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await eliminarGranPremio(req.params.id);
        if (result === 0) {
            return res.status(404).json({ message: "Gran Premio no encontrado" });
        }
        res.status(204).send(); // Indica que fue eliminado
    } catch (err) {
        next(err);
    }
});

export default granPremiosRouter;
