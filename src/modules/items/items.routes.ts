import express, { Router } from "express";
import { addItem, getAvailableItem, getIteamById, getItems, updateItemAvailability } from "./items.controller";
const router = Router()

router.get('/items', getItems)
router.post('/addItem', addItem)
router.get('/getItemById/:id', getIteamById)
router.get('/getAvailableItems', getAvailableItem)
router.patch('/updateItemAvailability/:id', updateItemAvailability)

export default router