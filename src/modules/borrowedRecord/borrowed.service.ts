import { NextFunction } from 'express'
import borrowTable from './borrowredRecords.table'
import items from '../items/items.table'
import moment from 'moment'

export const fetchRecordService = async () => {
    try {
        const records = await borrowTable.findAll()
        return records
    } catch (error) {
        throw new Error("Failed to fetch borrow records");
    }
}

export const newBorrowRecordWithStatus = async (itemId: number) => {
    try {
        const chkItemAlreadyBorrowed = await borrowTable.findOne({ where: { itemId: itemId, status: 'BORROWED' } })
        return chkItemAlreadyBorrowed
    } catch (error) {
        throw new Error("Failed to fetch borrow records");
    }
}

export const createNewBorrowRecord = async (itemId: number, borrowerName: string, expectedReturnDate: Date) => {
    try {
        const newRec = await borrowTable.create({
            itemId: itemId,
            borrowerName: borrowerName,
            borrowedDate: new Date(),
            expectedReturnDate
        })
        return newRec
    } catch (error) {
        throw new Error("Failed to create borrow records");
    }
}

export const updateAvailability = async (itemId: number) => {
    try {
        const updateItemAvailability = await items.update(
            { isAvailable: false },
            { where: { id: itemId } }
        )
        return updateItemAvailability
    } catch (error) {
        throw new Error("Failed to update availability of record");
    }
}

export const findOneRecord = async (id: number) => {
    try {
        const rec = await borrowTable.findOne({ where: { id } })
        return rec
    } catch (error) {
        throw new Error("Failed to find record");
    }
}

export const updateStatusService = async (id: number) => {
    try {
        const r = await borrowTable.update(
            {
                status: 'RETURNED',
                actualReturnDate: new Date()
            },
            { where: { id } }
        )
        return r
    } catch (error) {
        throw new Error("Failed to update status of given record");
    }
}

export const returnUpdateAvailability = async (id: number) => {
    try {
        const updateItemAvailability = await items.update(
            { isAvailable: true },
            { where: { id } }
        )
        return updateItemAvailability
    } catch (error) {
        throw new Error("Failed to update status of given record");
    }
}