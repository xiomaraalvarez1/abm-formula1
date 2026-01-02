import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Circuito = sequelize.define("Circuito", {
    idCircuito: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "ID_CIRCUITO",
    },
    nombre: {
        type: DataTypes.STRING(50),
        field: "NOMBRE",
    },
    ubicacion: {
        type: DataTypes.STRING(50),
        field: 'UBICACION',
    },
    longitud: {
        type: DataTypes.DECIMAL(5, 2),
        field: 'LONGITUD',
    },
}, {
    timestamps: false,
    tableName: "CIRCUITO",
});

export default Circuito;