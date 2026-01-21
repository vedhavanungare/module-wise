import { sequelize } from "../../config/initializationFile";

import { Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import items from "../items/items.table";

class borrowredRecords extends Model<
    InferAttributes<borrowredRecords>,
    InferCreationAttributes<borrowredRecords,
    {
      omit: "status" | "actualReturnDate";
    }>
> {
    declare id: CreationOptional<number>
    declare itemId: number
    declare borrowerName: string
    declare borrowedDate: Date
    declare expectedReturnDate: Date
    declare actualReturnDate: Date | null
    declare status: 'BORROWED' | 'RETURNED'
}

borrowredRecords.init(
    {
        id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey:true
        },
        itemId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'items',
                key: 'id'
            }
        },
        borrowerName:{
            type: DataTypes.STRING,
            allowNull:false
        },
        borrowedDate:{
            type: DataTypes.DATE,
            allowNull:false
        },
        expectedReturnDate:{
            type: DataTypes.DATE,
            allowNull:false
        },
        actualReturnDate:{
            type: DataTypes.DATE,
            allowNull:true
        },
        status:{
            type:DataTypes.ENUM('BORROWED', 'RETURNED'),
            defaultValue:'BORROWED'
        }
    },{
        sequelize,
        tableName:'borrowredRecords',
        timestamps:true
    }
)

items.hasMany(borrowredRecords, { foreignKey: "id" });
borrowredRecords.belongsTo(items, { foreignKey: "id" });

export default borrowredRecords