import { Request, Response, NextFunction } from "express";
import borrowredRecord from "./borrowredRecords.table";
import { AppError } from "../../utils/AppError.util";
import { addBorrowRec } from "./addBorrowRecord.type";
import items from "../items/items.table";
import moment from "moment";
import { fetchRecordService, returnUpdateAvailability, updateStatusService, newBorrowRecordWithStatus, createNewBorrowRecord, updateAvailability, findOneRecord } from './borrowed.service'
import { NUMBER } from "sequelize";

export const getBorrowRecords = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const records = await fetchRecordService()
        if (!records)
            return next(new AppError('No records were found.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records found.',
            data: records
        })
    } catch (error) {
        next(error)
    }
}

export const borrowRecord = async (req: Request<{}, {}, addBorrowRec>, res: Response, next: NextFunction) => {
    try {
        const r = req.body
        if (!r.itemId || !r.borrowerName || !r.expectedReturnDate)
            return next(new AppError('Data is insufficient.', 400))

        const chkItemAlreadyBorrowed = await newBorrowRecordWithStatus(r.itemId)
        if (chkItemAlreadyBorrowed)
            return next(new AppError('Item has aleready borrowed you need to wait until it gets returned..', 404))

        const chkExprectedReturnDate = moment(r.expectedReturnDate, 'YYYY-MM-DD', true)

        if (!chkExprectedReturnDate.isValid())
            return next(new AppError('Date is invalid re-enter date in format of YYYY-MM-DD.', 404))

        const newRec = await createNewBorrowRecord(r.itemId, r.borrowerName, chkExprectedReturnDate.toDate())

        if (!newRec)
            return next(new AppError('Problem occured while adding new borrowed record.', 400))

        const updateItemAvailability = await updateAvailability(r.itemId)

        if (!updateItemAvailability)
            return next(new AppError('Availability of item has not been updated.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: `Item has been now borrowed by ${r.borrowerName}`,
            data: newRec
        })
    } catch (error) {
        next(error)
    }
}

export const getSpecificRecord = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.itemId)
        if (!id)
            return next(new AppError('Id was not received.', 400))

        const rec = await findOneRecord(id)
        if (!rec)
            return next(new AppError('Record does not exist.', 404))

        if (!(rec.status === 'BORROWED'))
            return next(new AppError('There are no items borrowed.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Record fetched.',
            data: rec
        })
    } catch (error) {
        next(error)
    }
}

export const returnItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.itemId)
        if (!id)
            return next(new AppError('Id has been not received.', 400))

        const rec = await findOneRecord(id)
        if (!rec)
            return next(new AppError('Record does not exist with given id.', 404))

        if (rec.status === 'RETURNED')
            return next(new AppError('Item is available to borrow not to return.', 404))

        const updateStatus = 'RETURNED'
        const r = await updateStatusService(id)

        if (!r)
            return next(new AppError('Problem occured while updating the status.', 400))

        const updateItemAvailability = await returnUpdateAvailability(id)

        if (!updateItemAvailability)
            return next(new AppError('Availability of item has not been updated.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'record has been updated to returned',
            data: r
        })
    } catch (error) {
        next(error)
    }
}