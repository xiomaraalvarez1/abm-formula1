import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Equipo = sequelize.define("Equipo", {
    idEquipo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "ID_EQUIPO",
    },
    nombre: {
        type: DataTypes.STRING(50),
        field: "NOMBRE",
    },
    sede: {
        type: DataTypes.STRING(50),
        field: "SEDE",
    },
}, {
    timestamps: false,
    tableName: "EQUIPO",
});

export default Equipo;
