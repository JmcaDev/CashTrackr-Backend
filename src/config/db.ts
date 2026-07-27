import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
dotenv.config()

import { Budget } from '../models/Budget.js'
import { Expense } from '../models/Expense.js'

const dbURL = process.env.DATABASE_URL

if(!dbURL){
  throw new Error('La variable de entorno DATABASE_URL no se ha configurado')
}

export const db = new Sequelize( dbURL ,{
  models: [Budget, Expense],
  dialectOptions: {
    ssl: {
      require: false
    }
  }
})