import type {Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  const bearer = req.headers.authorization

    if(!bearer){
      const error = new Error('No Autorizado')
      return res.status(401).json({error: error.message})
    }

    const [ , token] = bearer.split(' ')

    if(!token){
      const error = new Error('No Autorizado')
      return res.status(401).json({error: error.message})
    }

    try {
      const secret = process.env.JWT_SECRET
      if(!secret){
        throw new Error('Variable de entorno JWT_SECRET no configurada')
      }

      const decoded = jwt.verify(token, secret)
      if(typeof decoded === 'object' && decoded.id){
        const user = await User.findByPk(decoded.id, {
          attributes: ['id', 'name', 'email']
        })
        res.locals.user = user
        next()
      }
    } catch (error) {
      res.status(500).json({error: 'Token no válido'})
    }
}