import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import dbInit from "./data/db-init.js";

// Importasr los middlewares
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";


// Importar los routers
import serverStatusRouter from "./routers/serverStatus.router.js";
import automovilesRouter from "./routers/automoviles.router.js"
import circuitosRouter from "./routers/circuitos.router.js"
import contratosRouter from "./routers/contratos.router.js"
import empleadosRouter from "./routers/empleados.router.js"
import equiposRouter from "./routers/equipos.router.js"
import granPremiosRouter from "./routers/granPremios.router.js";
import participacionesRouter from "./routers/participaciones.router.js";
import pilotosRouter from "./routers/pilotos.router.js";
import resultadosTemporadaRouter from "./routers/resultadosTemporadas.router.js";
import rolesRouter from "./routers/roles.router.js";
import temporadasRouter from "./routers/temporadas.router.js";


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/status", (req, res) => {
    res.json({ respuesta: "API iniciada y escuchando..." });
});

app
    .use("/status", serverStatusRouter)


// Usar los routers importados 
app
    .use("/automoviles", automovilesRouter)
    .use("/circuitos",circuitosRouter)
    .use("/contratos",contratosRouter )
    .use("/empleados",empleadosRouter )
    .use("/equipo",equiposRouter )
    .use("/granPremios", granPremiosRouter)
    .use("/participaciones", participacionesRouter)
    .use("/pilotos", pilotosRouter)
    .use("/resultadosTemporadas", resultadosTemporadaRouter)
    .use("/roles", rolesRouter)
    .use("/temporadas", temporadasRouter)

app
    .use(errorHandler)
    .use(notFound);

(async function start() {
    const PORT = process.env.PORT || 3001;

    // Inicializar la conexión a la base de datos
    await dbInit();

    // Iniciar el servidor
    app.listen(PORT, () => {
        console.log(`Servidor iniciado y escuchando en el puerto ${PORT}`);
    });
}());

export default app;