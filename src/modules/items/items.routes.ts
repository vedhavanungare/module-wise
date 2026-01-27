import express, { Router } from "express";
import { addItem, getAvailableItem, getIteamById, getItems, updateItemAvailability, chkCronApi } from "./items.controller";
const router = Router()
import cron from 'node-cron'
import { chkCRONController } from "./items.service";

router.get('/items', getItems)
router.post('/addItem', addItem)
router.get('/getItemById/:id', getIteamById)
router.get('/getAvailableItems', getAvailableItem)
router.patch('/updateItemAvailability/:id', updateItemAvailability)
cron.schedule('* * * * *', chkCRONController)


export default router