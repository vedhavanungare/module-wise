"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRec = exports.newCondition = exports.getCondition = void 0;
const AppError_util_1 = require("../../utils/AppError.util");
const condition_service_1 = require("./condition.service");
const getCondition = async (req, res, next) => {
    try {
        const r = await (0, condition_service_1.fecthConditionrecords)();
        if (r.length === 0)
            return next(new AppError_util_1.AppError('No records found.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records fetched.',
            data: r
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCondition = getCondition;
const newCondition = async (req, res, next) => {
    try {
        const { borrowRecordId } = req.body;
        if (!borrowRecordId)
            return next(new AppError_util_1.AppError('Id or condition is missing.', 400));
        const chkConditionExist = await (0, condition_service_1.findId)(borrowRecordId);
        if (chkConditionExist)
            return next(new AppError_util_1.AppError('Either record does not exist.', 400));
        const r = await (0, condition_service_1.createRecord)(borrowRecordId);
        if (!r)
            return next(new AppError_util_1.AppError('Problem occured while adding new condition.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'New condition record added.',
            data: r
        });
    }
    catch (error) {
        next(error);
    }
};
exports.newCondition = newCondition;
const updateRec = async (req, res, next) => {
    try {
        const { borrowRecordId } = req.body;
        if (!borrowRecordId)
            return next(new AppError_util_1.AppError('Id or condition is missing.', 400));
        const chkConditionExist = await (0, condition_service_1.findId)(borrowRecordId);
        if (!chkConditionExist)
            return next(new AppError_util_1.AppError('Either record does not exist.', 400));
        const record = !chkConditionExist.isTampered;
        const r = await (0, condition_service_1.updatetampering)(borrowRecordId, record);
        if (!r)
            return next(new AppError_util_1.AppError('Problem occured while adding new condition.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Condition updated.',
            data: r
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateRec = updateRec;
