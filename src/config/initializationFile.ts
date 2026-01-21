import { Sequelize } from "sequelize"

export const sequelize = new Sequelize('tslogin', 'root', 'Root@1234', {
    host: 'localhost',
    dialect: 'mysql'
})