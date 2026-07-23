import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
dotenv.config()

const dbURL = process.env.DATABASE_URL

if(!dbURL){
  throw new Error('La variable de entorno DATABASE_URL no se ha configurado')
}

export const db = new Sequelize( dbURL ,{
  dialectOptions: {
    ssl: {
      require: false
    }
  }
})