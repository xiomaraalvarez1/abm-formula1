import appExpress from "express";
import {
        obtenerContratos, 
        crearContrato, 
        obtenerContratoPorId, 
        actualizarContrato, 
        eliminarContrato, 
        obtenerContratosPorFiltro
    } from "../services/contratos.service.js";

const contratosRouter = appExpress.Router();

// Obtener todos o filtrados los grandes premios
contratosRouter.get("/", async (req, res, next) => {
    try {
        let contratos = null;

        if (Object.keys(req.query).length === 0){
        contratos = await obtenerContratos();
        }
        else {
            contratos = await obtenerContratosPorFiltro(req.query)
        };
        res.json(contratos);
       
    }catch (err) {
        next(err);
    }
});

// Crear un nuevo contrato
contratosRouter.post("/", async (req, res, next) => {
    try {
        const contrato = await crearContrato(req.body);
        res
        .status(201) //Indica que fue creado
        .json(contrato);
    }
    catch (err) {
        next(err);
    }
});

// Obtener un contrato por ID
contratosRouter.get("/:id", async (req, res, next) => {
    try {
        const contrato = await obtenerContratoPorId(req.params.id);
        if (contrato) {
            res.json(contrato);
        }
        else {
            res.status(404).send("contrato not found");
        }
    }
    catch (err) {
        next(err);
    }
});

// Actualizar un contrato por ID
contratosRouter.put("/:id", async (req, res, next) => {
    try {
        await actualizarContrato(req.params.id, req.body);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

// Eliminar un contrato por ID
contratosRouter.delete("/:id", async (req, res, next) => {
    try {
        await eliminarContrato(req.params.id);
        res.sendStatus(204);
    }
    catch (err) {
        next(err);
    }
});

export default contratosRouter;