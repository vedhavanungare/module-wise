"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("../../config/initializationFile");
const borrowredRecords_table_1 = __importDefault(require("../borrowedRecord/borrowredRecords.table"));
const sequelize_1 = require("sequelize");
class conditionLog extends sequelize_1.Model {
}
conditionLog.init({
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    borrowRecordId: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'borrowredRecords',
            key: 'id'
        }
    },
    isTampered: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    sequelize: initializationFile_1.sequelize,
    timestamps: true
});
borrowredRecords_table_1.default.hasMany(conditionLog, { foreignKey: "id" });
conditionLog.belongsTo(borrowredRecords_table_1.default, { foreignKey: "id" });
exports.default = conditionLog;
