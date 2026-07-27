import express from 'express' 
import colors from 'colors'
import morgan from 'morgan'
import { db } from './config/db.js'
import budgetRouter from './routes/budgetRouter.js'

async function connectDB() {
  try {
    await db.authenticate()
    db.sync()
    console.log(colors.cyan('Conexión exitosa a la DB'))
  } catch (error) {
    console.log(colors.bgRed('Fallo la Conexión a la DB'))
  }
}
connectDB()

const app = express()

app.use(morgan('dev'))

app.use(express.json())

app.use('/api/budgets', budgetRouter)

export default app