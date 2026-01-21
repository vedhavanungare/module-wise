import { it } from 'node:test'
import { sequelize } from '../../config/initializationFile'

import { Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional } from 'sequelize'

class items extends Model<
    InferAttributes<items>,
    InferCreationAttributes<items>
> {
    declare id: CreationOptional<number>
    declare name: string
    declare isAvailable: CreationOptional<boolean>
}

items.init(
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        isAvailable: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    },
    {
        sequelize,
        tableName: 'items',
        timestamps: true
    }
)

export default items