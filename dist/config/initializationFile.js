"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
exports.sequelize = new sequelize_1.Sequelize('tslogin', 'root', 'Root@1234', {
    host: 'localhost',
    dialect: 'mysql'
});
