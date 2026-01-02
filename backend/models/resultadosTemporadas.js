import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Piloto from "./pilotos.js";
import Temporada from "./temporadas.js";

const ResultadosTemporada  = sequelize.define('ResultadosTemporada  ', {
    idResultados: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'ID_RESULTADOS',
    },
    idPiloto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_PILOTO',
        },
    idTemporada: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_TEMPORADA',
    },
    puntosTotales: {
        type: DataTypes.INTEGER,
        field: 'PUNTOS_TOTALES',
    },
    victorias: {
        type: DataTypes.STRING(8),
        field: 'VICTORIAS',
    },
    podios: {
        type: DataTypes.INTEGER,
        field: 'PODIOS',
    },
}, {
    timestamps: false,
    tableName: "RESULTADOS_TEMPORADA",
});

ResultadosTemporada.belongsTo(Piloto, { foreignKey: "idPiloto", as: "piloto" });
ResultadosTemporada.belongsTo(Temporada, { foreignKey: "idTemporada", as: "temporada" });

export default ResultadosTemporada;