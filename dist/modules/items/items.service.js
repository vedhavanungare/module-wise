"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.availabilityOfItem = exports.fidAllAvailable = exports.findIdById = exports.createRecord = exports.findId = exports.fetchRecords = void 0;
const items_table_1 = __importDefault(require("./items.table"));
const fetchRecords = async () => {
    try {
        return await items_table_1.default.findAll();
    }
    catch (error) {
        throw new Error("Failed to fetch records");
    }
};
exports.fetchRecords = fetchRecords;
const findId = async (name) => {
    try {
        return await items_table_1.default.findOne({ where: { name } });
    }
    catch (error) {
        throw new Error("Failed to fetch records");
    }
};
exports.findId = findId;
const createRecord = async (name) => {
    try {
        return await items_table_1.default.create({ name: name });
    }
    catch (error) {
        throw new Error("Failed to fetch records");
    }
};
exports.createRecord = createRecord;
const findIdById = async (id) => {
    try {
        return await items_table_1.default.findOne({ where: { id: id } });
    }
    catch (error) {
        throw new Error("Failed to fetch records");
    }
};
exports.findIdById = findIdById;
const fidAllAvailable = async () => {
    try {
        return await items_table_1.default.findAll({ where: { isAvailable: true } });
    }
    catch (error) {
        throw new Error("Failed to fetch available");
    }
};
exports.fidAllAvailable = fidAllAvailable;
const availabilityOfItem = async (id, updateAvailability) => {
    try {
        return await items_table_1.default.update({ isAvailable: updateAvailability }, { where: { id } });
    }
    catch (error) {
        throw new Error("Failed to fetch available");
    }
};
exports.availabilityOfItem = availabilityOfItem;
