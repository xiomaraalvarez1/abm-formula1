import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";

const Rol = sequelize.define("Rol", {
    idRol: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: "ID_Rol",
    },
    nombre: {
        type: DataTypes.STRING(50),
        field: "NOMBRE",
    },
    descripcion: {
        type: DataTypes.STRING(100),
        field: "DESCRIPCION",
    },
}, {
    timestamps: false,
    tableName: "ROL",
});

export default Rol;