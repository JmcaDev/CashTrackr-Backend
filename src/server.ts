import express from 'express' 
import colors from 'colors'
import morgan from 'morgan'
import { db } from './config/db.js'
import budgetRouter from './routes/budgetRouter.js'
import authRouter from './routes/authRouter.js'

async function connectDB() {
  try {
    await db.authenticate()
    await db.sync()
    console.log(colors.cyan('Conexión exitosa a la DB'))
  } catch (error) {
    console.log(colors.bgRed('Error al connectar a la base de datos'))
  }
}
connectDB()

const app = express()

app.use(morgan('dev'))

app.use(express.json())

/** Routing  */
app.use('/api/budgets', budgetRouter)
app.use('/api/auth', authRouter)

export default app