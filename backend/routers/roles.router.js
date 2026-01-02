import express from "express";
import { obtenerRoles, obtenerRolPorFiltro, obtenerRolPorId, crearRol, actualizarRol, eliminarRol } from "../services/roles.service.js";

const rolRouter = express.Router();

// Obtener todos los roles
rolRouter.get("/", async (req, res, next) => {
    try {
        let roles = null;

        if (Object.keys(req.query).length === 0){
            roles = await obtenerRoles();
        }
        else {
            roles = await obtenerRolPorFiltro(req.query)
        };
        res.json(roles);
    } catch (err) {
        next(err);
    }
});

// Obtener un rol por ID
rolRouter.get("/:id", async (req, res, next) => {
    try {
        const rol = await obtenerRolPorId(req.params.id);
        if (!rol) {
            return res.status(404).json({ message: "Rol no encontrado" });
        }
        res.json(rol);
    } catch (err) {
        next(err);
    }
});

// Crear un nuevo rol
rolRouter.post("/", async (req, res, next) => {
    try {
        const rol = await crearRol(req.body);
        res.status(201).json(rol); // Indica que fue creado
    } catch (err) {
        next(err);
    }
});

// Actualizar un rol por ID
rolRouter.put("/:id", async (req, res, next) => {
    try {
        const result = await actualizarRol(req.params.id, req.body);
        if (result[0] === 0) { // Sequelize update devuelve un array [número de filas afectadas]
            return res.status(404).json({ message: "Rol no encontrado" });
        }
        res.sendStatus(204);
    } catch (err) {
        next(err);
    }
});

// Eliminar un rol por ID
rolRouter.delete("/:id", async (req, res, next) => {
    try {
        const result = await eliminarRol(req.params.id);
        if (result === 0) {
            return res.status(404).json({ message: "Rol no encontrado" });
        }
        res.status(204).send(); // Indica que fue eliminado
    } catch (err) {
        next(err);
    }
});

export default rolRouter;
