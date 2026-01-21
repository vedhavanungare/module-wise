"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("../../config/initializationFile");
const sequelize_1 = require("sequelize");
const items_table_1 = __importDefault(require("../items/items.table"));
class borrowredRecords extends sequelize_1.Model {
}
borrowredRecords.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    itemId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'items',
            key: 'id'
        }
    },
    borrowerName: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: false
    },
    borrowedDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false
    },
    expectedReturnDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: false
    },
    actualReturnDate: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true
    },
    status: {
        type: sequelize_1.DataTypes.ENUM('BORROWED', 'RETURNED'),
        defaultValue: 'BORROWED'
    }
}, {
    sequelize: initializationFile_1.sequelize,
    tableName: 'borrowredRecords',
    timestamps: true
});
items_table_1.default.hasMany(borrowredRecords, { foreignKey: "id" });
borrowredRecords.belongsTo(items_table_1.default, { foreignKey: "id" });
exports.default = borrowredRecords;
