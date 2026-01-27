import express, { Router } from 'express'
import { getCondition, newCondition, updateRec } from './condition.controller'
const router = Router()
import cron from 'node-cron'

router.get('/getConditionLog', getCondition)
router.post('/createConditionLog', newCondition)
router.patch('/updateCondition', updateRec)

export default router