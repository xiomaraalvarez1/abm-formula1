// imports de sequelize y dotenv
import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

// ver si el log 
const logHabilitado = process.env.LOG;

const sequelize = new Sequelize({
    dialect: "sqlite",
    logging: (logHabilitado === "true") ? console.log : false,
    storage: "./data/formula1.db"
});

export default sequelize;