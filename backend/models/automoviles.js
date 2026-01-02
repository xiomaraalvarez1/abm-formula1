import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Equipo from "./equipos.js";

const Automovil = sequelize.define('Automovil ', {
    idAutomovil: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'ID_AUTOMOVIL',
    },
    modelo: {
        type: DataTypes.STRING(50),
        field: 'MODELO',
    },
    idEquipo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_EQUIPO',
    },
    anio: {
        type: DataTypes.INTEGER,
        field: 'AÑO',
    },
}, {
    timestamps: false,
    tableName: "AUTOMOVIL",
});

Automovil.belongsTo(Equipo, { foreignKey: "idEquipo", as: "equipo" });

export default Automovil;