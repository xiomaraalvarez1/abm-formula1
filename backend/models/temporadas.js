import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Temporada = sequelize.define("Temporada", {
    idTemporada: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "ID_TEMPORADA",
    },
    anio: {
        type: DataTypes.INTEGER,
        field: "AÑO",
    },
}, {
    timestamps: false,
    tableName: "TEMPORADA",
});

export default Temporada;