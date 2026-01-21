"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateItemAvailability = exports.getAvailableItem = exports.getIteamById = exports.addItem = exports.getItems = void 0;
const AppError_util_1 = require("../../utils/AppError.util");
const items_service_1 = require("./items.service");
const getItems = async (req, res, next) => {
    try {
        const items = await (0, items_service_1.fetchRecords)();
        if (!items || items.length === 0)
            return next(new AppError_util_1.AppError('No records found', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records found.',
            data: items
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getItems = getItems;
const addItem = async (req, res, next) => {
    try {
        const { name } = req.body;
        if (!name)
            return next(new AppError_util_1.AppError('Name has been not received.', 400));
        const chkItemExist = await (0, items_service_1.findId)(name);
        if (chkItemExist)
            return next(new AppError_util_1.AppError('Item already exists cannot add again.', 404));
        const newRecord = await (0, items_service_1.createRecord)(name);
        if (!newRecord)
            return next(new AppError_util_1.AppError('Problem occured while creating new record.', 404));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Item added successfully.',
            data: newRecord
        });
    }
    catch (error) {
        next(error);
    }
};
exports.addItem = addItem;
const getIteamById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!id)
            return next(new AppError_util_1.AppError('Id has been not received.', 400));
        const item = await (0, items_service_1.findIdById)(id);
        if (!item)
            return next(new AppError_util_1.AppError('Item was not found.', 404));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Record found.',
            data: item
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getIteamById = getIteamById;
const getAvailableItem = async (req, res, next) => {
    try {
        const availableItems = await (0, items_service_1.fidAllAvailable)();
        if (availableItems.length === 0)
            return next(new AppError_util_1.AppError('Any item is not available.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Available items found.',
            data: availableItems
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAvailableItem = getAvailableItem;
const updateItemAvailability = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!id)
            return next(new AppError_util_1.AppError('Id was not received.', 400));
        const chkItemExist = await (0, items_service_1.findIdById)(id);
        if (!chkItemExist)
            return next(new AppError_util_1.AppError('Item does exits', 404));
        const updateAvailability = !chkItemExist.isAvailable;
        const [affectedRows] = await (0, items_service_1.availabilityOfItem)(id, updateAvailability);
        if (affectedRows === 0)
            return next(new AppError_util_1.AppError('Availability has been not updated', 400));
        return res.status(200).json({
            sucsess: true,
            error: false,
            message: 'Availability has been updated.',
            data: affectedRows
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateItemAvailability = updateItemAvailability;
