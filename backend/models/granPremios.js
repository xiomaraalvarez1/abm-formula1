import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Circuito from "./circuitos.js";
import Temporada from "./temporadas.js";

const GranPremio = sequelize.define('GranPremio', {
    idGP: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'ID_GP'
    },
    idTemporada: {
      type: DataTypes.INTEGER,
      field: 'ID_TEMPORADA'
    },
    nombre: {
      type: DataTypes.STRING(50),
      field: 'NOMBRE'
    },
    idCircuito: {
      type: DataTypes.INTEGER,
      field: 'ID_CIRCUITO'
    },
    fecha: {
      type: DataTypes.DATE,
      field: 'FECHA'
    }
}, {
    timestamps: false,
    tableName: "GRAN_PREMIO",
});

GranPremio.belongsTo(Temporada, { foreignKey: "idTemporada", as: "temporada" });
GranPremio.belongsTo(Circuito, { foreignKey: "idCircuito", as: "circuito" });

export default GranPremio;