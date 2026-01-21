"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.returnItem = exports.getSpecificRecord = exports.borrowRecord = exports.getBorrowRecords = void 0;
const AppError_util_1 = require("../../utils/AppError.util");
const moment_1 = __importDefault(require("moment"));
const borrowed_service_1 = require("./borrowed.service");
const getBorrowRecords = async (req, res, next) => {
    try {
        const records = await (0, borrowed_service_1.fetchRecordService)();
        if (!records)
            return next(new AppError_util_1.AppError('No records were found.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records found.',
            data: records
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getBorrowRecords = getBorrowRecords;
const borrowRecord = async (req, res, next) => {
    try {
        const r = req.body;
        if (!r.itemId || !r.borrowerName || !r.expectedReturnDate)
            return next(new AppError_util_1.AppError('Data is insufficient.', 400));
        const chkItemAlreadyBorrowed = await (0, borrowed_service_1.newBorrowRecordWithStatus)(r.itemId);
        if (chkItemAlreadyBorrowed)
            return next(new AppError_util_1.AppError('Item has aleready borrowed you need to wait until it gets returned..', 404));
        const chkExprectedReturnDate = (0, moment_1.default)(r.expectedReturnDate, 'YYYY-MM-DD', true);
        if (!chkExprectedReturnDate.isValid())
            return next(new AppError_util_1.AppError('Date is invalid re-enter date in format of YYYY-MM-DD.', 404));
        const newRec = await (0, borrowed_service_1.createNewBorrowRecord)(r.itemId, r.borrowerName, chkExprectedReturnDate.toDate());
        if (!newRec)
            return next(new AppError_util_1.AppError('Problem occured while adding new borrowed record.', 400));
        const updateItemAvailability = await (0, borrowed_service_1.updateAvailability)(r.itemId);
        if (!updateItemAvailability)
            return next(new AppError_util_1.AppError('Availability of item has not been updated.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: `Item has been now borrowed by ${r.borrowerName}`,
            data: newRec
        });
    }
    catch (error) {
        next(error);
    }
};
exports.borrowRecord = borrowRecord;
const getSpecificRecord = async (req, res, next) => {
    try {
        const id = Number(req.params.itemId);
        if (!id)
            return next(new AppError_util_1.AppError('Id was not received.', 400));
        const rec = await (0, borrowed_service_1.findOneRecord)(id);
        if (!rec)
            return next(new AppError_util_1.AppError('Record does not exist.', 404));
        if (!(rec.status === 'BORROWED'))
            return next(new AppError_util_1.AppError('There are no items borrowed.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'Record fetched.',
            data: rec
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getSpecificRecord = getSpecificRecord;
const returnItem = async (req, res, next) => {
    try {
        const id = Number(req.params.itemId);
        if (!id)
            return next(new AppError_util_1.AppError('Id has been not received.', 400));
        const rec = await (0, borrowed_service_1.findOneRecord)(id);
        if (!rec)
            return next(new AppError_util_1.AppError('Record does not exist with given id.', 404));
        if (rec.status === 'RETURNED')
            return next(new AppError_util_1.AppError('Item is available to borrow not to return.', 404));
        const updateStatus = 'RETURNED';
        const r = await (0, borrowed_service_1.updateStatusService)(id);
        if (!r)
            return next(new AppError_util_1.AppError('Problem occured while updating the status.', 400));
        const updateItemAvailability = await (0, borrowed_service_1.returnUpdateAvailability)(id);
        if (!updateItemAvailability)
            return next(new AppError_util_1.AppError('Availability of item has not been updated.', 400));
        return res.status(200).json({
            success: true,
            error: false,
            message: 'record has been updated to returned',
            data: r
        });
    }
    catch (error) {
        next(error);
    }
};
exports.returnItem = returnItem;
