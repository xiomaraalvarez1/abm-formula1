import express from "express";
import { obtenerPilotos, obtenerPilotoPorId, obtenerPilotoPorFiltro, crearPiloto, actualizarPiloto, eliminarPiloto } from "../services/pilotos.service.js";

const pilotoRouter = express.Router();

// Obtener todos los pilotos
pilotoRouter.get("/", async (req, res, next) => {
    try {
        let pilotos = null;
        
        if (Object.keys(req.query).length === 0){
            pilotos = await obtenerPilotos();
        }
        else {
            pilotos = await obtenerPilotoPorFiltro(req.query)
        };

        res.json(pilotos);
    } catch (err) {
        next(err);
    }
});

// Obtener un piloto por ID
pilotoRouter.get("/:id", async (req, res, next) => {
    try {
        const piloto = await obtenerPilotoPorId(req.params.id);
        if (!piloto) {
            return res.status(404).json({ message: "Piloto no encontrado" });
        }
        res.json(piloto);
    } catch (err) {
        next(err);
    }
});

// Crear un nuevo piloto
pilotoRouter.post("/", async (req, res, next) => {
    try {
        const piloto = await crearPiloto(req.body);
        res.status(201).json(piloto); // Indica que fue creado
    } catch (err) {
        next(err);
    }
});

// Actualizar un piloto por ID
pilotoRouter.put("/:id", async (req, res, next) => {
    try {
        const piloto = await actualizarPiloto(req.params.id, req.body);
        if (piloto[0] === 0) { // Sequelize update devuelve un array [número de filas afectadas]
            return res.status(404).json({ message: "Piloto no encontrado" });
        }
        res.sendStatus(204);
    } catch (err) {
        next(err);
    }
});

// Eliminar un piloto por ID
pilotoRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await eliminarPiloto(req.params.id);
        if (result === 0) {
            return res.status(404).json({ message: "Piloto no encontrado" });
        }
        res.status(204).send(); // Indica que fue eliminado
    } catch (err) {
        next(err);
    }
});

export default pilotoRouter;
