import { Request, Response, NextFunction } from "express";
import conTable from './conditionLog.table'
import { AppError } from "../../utils/AppError.util";
import { conLog } from "./conLog.type";
import { fecthConditionrecords, findId, createRecord, updatetampering } from './condition.service'

export const getCondition = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const r = await fecthConditionrecords()
        if (r.length === 0)
            return next(new AppError('No records found.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records fetched.',
            data: r
        })
    } catch (error) {
        next(error)
    }
}

export const newCondition = async (req: Request<{}, {}, conLog>, res: Response, next: NextFunction) => {
    try {
        const { borrowRecordId } = req.body
        if (!borrowRecordId)
            return next(new AppError('Id or condition is missing.', 400))

        const chkConditionExist = await findId(borrowRecordId)
        if (chkConditionExist)
            return next(new AppError('Either record does not exist.', 400))

        const r = await createRecord(borrowRecordId)

        if (!r)
            return next(new AppError('Problem occured while adding new condition.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'New condition record added.',
            data: r
        })
    } catch (error) {
        next(error)
    }
}

export const updateRec = async (req: Request<{}, {}, conLog>, res: Response, next: NextFunction) => {
    try {
        const { borrowRecordId } = req.body
        if (!borrowRecordId)
            return next(new AppError('Id or condition is missing.', 400))

        const chkConditionExist = await findId(borrowRecordId)
        if (!chkConditionExist)
            return next(new AppError('Either record does not exist.', 400))

        const record = !chkConditionExist.isTampered

        const r = await updatetampering(borrowRecordId, record)

        if (!r)
            return next(new AppError('Problem occured while adding new condition.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Condition updated.',
            data: r
        })
    } catch (error) {
        next(error)
    }
}