"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatetampering = exports.createRecord = exports.findId = exports.fecthConditionrecords = void 0;
const conditionLog_table_1 = __importDefault(require("./conditionLog.table"));
const fecthConditionrecords = async () => {
    try {
        return await conditionLog_table_1.default.findAll();
    }
    catch (error) {
        throw new Error("Failed to fetch record");
    }
};
exports.fecthConditionrecords = fecthConditionrecords;
const findId = async (borrowRecordId) => {
    try {
        return await conditionLog_table_1.default.findOne({ where: { borrowRecordId: borrowRecordId } });
    }
    catch (error) {
        throw new Error("Failed to fetch record");
    }
};
exports.findId = findId;
const createRecord = async (borrowRecordId) => {
    try {
        return await conditionLog_table_1.default.create({
            borrowRecordId: borrowRecordId
        });
    }
    catch (error) {
        throw new Error("Failed to fetch record");
    }
};
exports.createRecord = createRecord;
const updatetampering = async (borrowRecordId, record) => {
    try {
        return await conditionLog_table_1.default.update({
            borrowRecordId: borrowRecordId,
            isTampered: record
        }, { where: { id: borrowRecordId } });
    }
    catch (error) {
        throw new Error("Failed to fetch record");
    }
};
exports.updatetampering = updatetampering;
