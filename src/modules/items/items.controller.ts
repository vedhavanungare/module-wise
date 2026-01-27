import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../utils/AppError.util'
import itemTable from './items.table'
import { addItemType } from './addItem.type'
import { fetchRecords, findId, createRecord, findIdById, fidAllAvailable, availabilityOfItem, chkCRONController } from './items.service'

export const getItems = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const items = await fetchRecords()
        if (!items || items.length === 0)
            return next(new AppError('No records found', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Records found.',
            data: items
        })
    } catch (error) {
        next(error)
    }
}

export const addItem = async (req: Request<{}, {}, addItemType>, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body
        if (!name)
            return next(new AppError('Name has been not received.', 400))

        const chkItemExist = await findId(name)
        if (chkItemExist)
            return next(new AppError('Item already exists cannot add again.', 404))

        const newRecord = await createRecord(name)
        if (!newRecord)
            return next(new AppError('Problem occured while creating new record.', 404))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Item added successfully.',
            data: newRecord
        })
    } catch (error) {
        next(error)
    }
}

export const getIteamById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id)
        if (!id)
            return next(new AppError('Id has been not received.', 400))

        const item = await findIdById(id)
        if (!item)
            return next(new AppError('Item was not found.', 404))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Record found.',
            data: item
        })
    } catch (error) {
        next(error)
    }
}

export const getAvailableItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const availableItems = await fidAllAvailable()
        if (availableItems.length === 0)
            return next(new AppError('Any item is not available.', 400))

        return res.status(200).json({
            success: true,
            error: false,
            message: 'Available items found.',
            data: availableItems
        })
    } catch (error) {
        next(error)
    }
}

export const updateItemAvailability = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id)
        if (!id)
            return next(new AppError('Id was not received.', 400))

        const chkItemExist = await findIdById(id)
        if (!chkItemExist)
            return next(new AppError('Item does exits', 404))

        const updateAvailability = !chkItemExist.isAvailable

        const [affectedRows] = await availabilityOfItem(id, updateAvailability)

        if (affectedRows === 0)
            return next(new AppError('Availability has been not updated', 400))

        return res.status(200).json({
            sucsess: true,
            error: false,
            message: 'Availability has been updated.',
            data: affectedRows
        })
    } catch (error) {
        next(error)
    }
}

export const chkCronApi = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const msg = await chkCRONController()
        return res.status(200).json({
            success: true,
            error: false,
            message: 'CRON api fetched successfully.',
            data: msg
        })
    } catch (error) {
        next(error)
    }
}