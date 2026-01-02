import express from "express";
import { 
    obtenerResultadosTemporadas, 
    obtenerResultadosTemporadaPorFiltro, 
    obtenerResultadosTemporadaPorId, 
    crearResultadosTemporada, 
    actualizarResultadosTemp, 
    eliminarResultadosTemp } from "../services/resultadosTemporadas.service.js";

const resultadosTemporadaRouter = express.Router();

// Obtener todos los resultados de la temporada
resultadosTemporadaRouter.get("/", async (req, res, next) => {
    try {
        let resultadosTemporada = null;

        if (Object.keys(req.query).length === 0){
            resultadosTemporada = await obtenerResultadosTemporadas();
        }
        else {
            resultadosTemporada = await obtenerResultadosTemporadaPorFiltro(req.query)
        };

        res.json(resultadosTemporada)
    } catch (err) {
        next(err);
    }
});

// Obtener un resultado de la temporada por ID
resultadosTemporadaRouter.get("/:id", async (req, res, next) => {
    try {
        const resultado = await obtenerResultadosTemporadaPorId(req.params.id);
        if (!resultado) {
            return res.status(404).json({ message: "Resultado de temporada no encontrado" });
        }
        res.json(resultado);
    } catch (err) {
        next(err);
    }
});

// Crear un nuevo resultado de temporada
resultadosTemporadaRouter.post("/", async (req, res, next) => {
    try {
        const resultado = await crearResultadosTemporada(req.body);
        res.status(201).json(resultado); // Indica que fue creado
    } catch (err) {
        next(err);
    }
});

// Actualizar un resultado de temporada por ID
resultadosTemporadaRouter.put("/:id", async (req, res, next) => {
    try {
        const resultado = await actualizarResultadosTemp(req.params.id, req.body);
        if (resultado[0] === 0) { // Sequelize update devuelve un array [número de filas afectadas]
            return res.status(404).json({ message: "Resultado de temporada no encontrado" });
        }
        res.sendStatus(204);
    } catch (err) {
        next(err);
    }
});

// Eliminar un resultado de temporada por ID
resultadosTemporadaRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await eliminarResultadosTemp(req.params.id);
        if (result === 0) {
            return res.status(404).json({ message: "Resultado de temporada no encontrado" });
        }
        res.status(204).send(); // Indica que fue eliminado
    } catch (err) {
        next(err);
    }
});

export default resultadosTemporadaRouter;
