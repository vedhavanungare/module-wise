"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.returnUpdateAvailability = exports.updateStatusService = exports.findOneRecord = exports.updateAvailability = exports.createNewBorrowRecord = exports.newBorrowRecordWithStatus = exports.fetchRecordService = void 0;
const borrowredRecords_table_1 = __importDefault(require("./borrowredRecords.table"));
const items_table_1 = __importDefault(require("../items/items.table"));
const fetchRecordService = async () => {
    try {
        const records = await borrowredRecords_table_1.default.findAll();
        return records;
    }
    catch (error) {
        throw new Error("Failed to fetch borrow records");
    }
};
exports.fetchRecordService = fetchRecordService;
const newBorrowRecordWithStatus = async (itemId) => {
    try {
        const chkItemAlreadyBorrowed = await borrowredRecords_table_1.default.findOne({ where: { itemId: itemId, status: 'BORROWED' } });
        return chkItemAlreadyBorrowed;
    }
    catch (error) {
        throw new Error("Failed to fetch borrow records");
    }
};
exports.newBorrowRecordWithStatus = newBorrowRecordWithStatus;
const createNewBorrowRecord = async (itemId, borrowerName, expectedReturnDate) => {
    try {
        const newRec = await borrowredRecords_table_1.default.create({
            itemId: itemId,
            borrowerName: borrowerName,
            borrowedDate: new Date(),
            expectedReturnDate
        });
        return newRec;
    }
    catch (error) {
        throw new Error("Failed to create borrow records");
    }
};
exports.createNewBorrowRecord = createNewBorrowRecord;
const updateAvailability = async (itemId) => {
    try {
        const updateItemAvailability = await items_table_1.default.update({ isAvailable: false }, { where: { id: itemId } });
        return updateItemAvailability;
    }
    catch (error) {
        throw new Error("Failed to update availability of record");
    }
};
exports.updateAvailability = updateAvailability;
const findOneRecord = async (id) => {
    try {
        const rec = await borrowredRecords_table_1.default.findOne({ where: { id } });
        return rec;
    }
    catch (error) {
        throw new Error("Failed to find record");
    }
};
exports.findOneRecord = findOneRecord;
const updateStatusService = async (id) => {
    try {
        const r = await borrowredRecords_table_1.default.update({
            status: 'RETURNED',
            actualReturnDate: new Date()
        }, { where: { id } });
        return r;
    }
    catch (error) {
        throw new Error("Failed to update status of given record");
    }
};
exports.updateStatusService = updateStatusService;
const returnUpdateAvailability = async (id) => {
    try {
        const updateItemAvailability = await items_table_1.default.update({ isAvailable: true }, { where: { id } });
        return updateItemAvailability;
    }
    catch (error) {
        throw new Error("Failed to update status of given record");
    }
};
exports.returnUpdateAvailability = returnUpdateAvailability;
