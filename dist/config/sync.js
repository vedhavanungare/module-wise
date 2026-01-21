"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initializationFile_1 = require("./initializationFile");
require("../modules/borrowedRecord/borrowredRecords.table");
require("../modules/conditionLog/conditionLog.table");
require("../modules/items/items.table");
(async () => {
    try {
        await initializationFile_1.sequelize.sync();
        console.log('All three tables are created.');
    }
    catch (error) {
        console.error(error);
    }
})();
