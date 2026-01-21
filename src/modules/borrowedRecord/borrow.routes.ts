import express, { Router } from 'express'
import { borrowRecord, getBorrowRecords, getSpecificRecord, returnItem } from './borrow.controller'
const router = Router()

router.get('/borrowedRecords', getBorrowRecords)
router.post('/createBorrowRecords', borrowRecord)
router.get('/getBorrowRecordOfItem/:itemId', getSpecificRecord)
router.get('/returnItem/:itemId', returnItem)

export default router