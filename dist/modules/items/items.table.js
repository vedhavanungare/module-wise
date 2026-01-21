"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("../../config/initializationFile");
const sequelize_1 = require("sequelize");
class items extends sequelize_1.Model {
}
items.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    isAvailable: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    sequelize: initializationFile_1.sequelize,
    tableName: 'items',
    timestamps: true
});
exports.default = items;
