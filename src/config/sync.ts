import { sequelize } from './initializationFile'
import '../modules/borrowedRecord/borrowredRecords.table'
import '../modules/conditionLog/conditionLog.table'
import '../modules/items/items.table'

    ; (async () => {
        try {
            await sequelize.sync()
            console.log('All three tables are created.');
        } catch (error) {
            console.error(error);
        }
    })()