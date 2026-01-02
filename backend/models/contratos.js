import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Piloto from "./pilotos.js";
import Equipo from "./equipos.js";

const Contrato = sequelize.define('Contrato ', {
    idContrato: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'ID_CONTRATO',
    },
    idPiloto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_PILOTO',
    },
    idEquipo: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_EQUIPO',
    },
    fechaInicio: {
        type: DataTypes.DATE,
        field: 'FECHA_INICIO',
    },
    fechaFin: {
        type: DataTypes.DATE,
        field: 'FECHA_FIN',
    },
}, {
    timestamps: false,
    tableName: "CONTRATO",
});

Contrato.belongsTo(Piloto, { foreignKey: "idPiloto", as: "piloto" });
Contrato.belongsTo(Equipo, { foreignKey: "idEquipo", as: "equipo" });

export default Contrato;