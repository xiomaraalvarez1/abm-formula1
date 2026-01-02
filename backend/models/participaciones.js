import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Piloto from "./pilotos.js";
import GranPremio from "./granPremios.js";

const Participacion = sequelize.define('Participacion ', {
    idParticipacion: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'ID_PARTICIPACION',
    },
    idPiloto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_PILOTO',
    },
    idGP: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ID_GP',
    },
    posicion: {
        type: DataTypes.INTEGER,
        field: 'POSICION',
    },
    tiempo: {
        type: DataTypes.STRING(8),
        field: 'TIEMPO',
    },
    puntos: {
        type: DataTypes.INTEGER,
        field: 'PUNTOS',
    },
}, {
    timestamps: false,
    tableName: "PARTICIPACION",
});

Participacion.belongsTo(Piloto, { foreignKey: "idPiloto", as: "piloto" });
Participacion.belongsTo(GranPremio, { foreignKey: "idGP", as: "GP" });

export default Participacion;