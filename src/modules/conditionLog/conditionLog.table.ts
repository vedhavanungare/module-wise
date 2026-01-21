import { sequelize } from "../../config/initializationFile"
import borrowredRecords from '../borrowedRecord/borrowredRecords.table'
import { Model, InferAttributes, InferCreationAttributes, DataTypes, CreationOptional } from "sequelize"

class conditionLog extends Model<
    InferAttributes<conditionLog>,
    InferCreationAttributes<conditionLog>
> {
    declare id: CreationOptional<number>
    declare borrowRecordId: number
    declare isTampered: CreationOptional<boolean>
}

conditionLog.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    borrowRecordId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'borrowredRecords',
            key: 'id'
        }
    },
    isTampered: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    sequelize,
    timestamps: true
})

borrowredRecords.hasMany(conditionLog, { foreignKey: "id" });
conditionLog.belongsTo(borrowredRecords, { foreignKey: "id" });

export default conditionLog