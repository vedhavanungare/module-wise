import express from 'express'
import type { Application } from 'express'
import cors from 'cors'

import itemRoutes from './modules/items/items.routes'
import borrowredRoutes from './modules/borrowedRecord/borrow.routes'
import conditionRoutes from './modules/conditionLog/condition.routes'

const app: Application = express()
app.use(express.json())
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use('/items', itemRoutes)
app.use('/borrow', borrowredRoutes)
app.use('/condition-log', conditionRoutes)

export default app