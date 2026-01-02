import { DataTypes } from "sequelize";
import sequelize from "../data/db.js";
import Equipo from "./equipos.js";
import Rol from "./roles.js";

const Empleado = sequelize.define("Empleado", {
  idEmpleado: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: "ID_EMPLEADO",
  },
  idEquipo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'ID_EQUIPO'
  },
  nombre: {
      type: DataTypes.STRING(50),
      field: "NOMBRE",
  },
  apellido: {
      type: DataTypes.STRING(50),
      field: "APELLIDO",
  },
  idJefe: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'ID_Jefe'
    },
  nacionalidad: {
    type: DataTypes.STRING(50),
    field: 'NACIONALIDAD'
  },
  fechaNacimiento: {
    type: DataTypes.DATE,
    field: 'FECHA_NACIMIENTO'
  },
  idRol: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'ID_ROL'
  },
}, {
    timestamps: false,
    tableName: "EMPLEADO",
});

Empleado.belongsTo(Equipo, { foreignKey: "idEquipo", as: "equipo" });
Empleado.belongsTo(Rol, { foreignKey: "idRol", as: "rol" });
Empleado.belongsTo(Empleado, { foreignKey: "idJefe", as: "jefe" });

export default Empleado;