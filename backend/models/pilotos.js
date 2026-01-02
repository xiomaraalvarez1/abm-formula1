import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Piloto = sequelize.define("Piloto", {
    idPiloto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "ID_PILOTO",
    },
    nombre: {
        type: DataTypes.STRING(50),
        field: "NOMBRE",
    },
    apellido: {
        type: DataTypes.STRING(50),
        field: "APELLIDO",
    },
    nacionalidad: {
        type: DataTypes.STRING(50),
        field: 'NACIONALIDAD',
    },
    fechaNacimiento: {
        type: DataTypes.DATE,
        field: 'FECHA_NACIMIENTO',
    },
}, {
    timestamps: false,
    tableName: "PILOTO",
});

export default Piloto;