import appExpress from "express";
import { obtenerParticipaciones, obtenerParticipacionPorId, obtenerParticipacionPorFiltro, crearParticipacion, actualizarParticipacion, eliminarParticipacion } from "../services/participaciones.service.js";

const participacionesRouter = appExpress.Router();

participacionesRouter.get("/", async (req, res, next) => {
    try {
        let participaciones = null;

        if (Object.keys(req.query).length === 0){
            participaciones = await obtenerParticipaciones();
        }
        else {
            participaciones = await obtenerParticipacionPorFiltro(req.query)
        }

        res.json(participaciones)
    }
    catch (err) {
        next(err);
    }
});

participacionesRouter.post("/", async (req, res, next) => {
    try {
        const participacion = await crearParticipacion(req.body);
        res
        .status(201) //Indica que fue creado
        .json(participacion);
    }
    catch (err) {
        next(err);
    }
});

// Obtener un gran premio por ID
participacionesRouter.get("/:id", async (req, res, next) => {
    try {
        const participacion = await obtenerParticipacionPorId(req.params.id);
        if (!participacion) {
            return res.status(404).json({ message: "Participación no encontrado" });
        }
        res.json(participacion);
    } catch (err) {
        next(err);
    }
});

// Actualizar un gran premio por ID
participacionesRouter.put("/:id", async (req, res, next) => {
    try {
        const participacion = await actualizarParticipacion(req.params.id, req.body);
        if (!participacion) {
            return res.status(404).json({ message: "Participación no encontrado" });
        }
        res.sendStatus(204);;
    } catch (err) {
        next(err);
    }
});

// Eliminar un gran premio por ID
participacionesRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await eliminarParticipacion(req.params.id);
        if (result === 0) {
            return res.status(404).json({ message: "Participación no encontrado" });
        }
        res.status(204).send(); // Indica que fue eliminado
    } catch (err) {
        next(err);
    }
});

export default participacionesRouter