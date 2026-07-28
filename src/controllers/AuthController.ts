import type { Request, Response } from 'express'
import { User } from '../models/User.js'
import { hashPassword } from '../utils/auth.js'
import { generateToken } from '../utils/token.js'
import { AuthEmail } from '../emails/AuthEmail.js'

export class AuthController {
  static register = async (req: Request, res: Response) => {

    const { email, password } = req.body

    //Prevenir duplicados
    const userExists = await User.findOne({where: {email}})
    if(userExists){
      const error = new Error('Un usuario con ese email ya esta registrado')
      return res.status(409).json({error: error.message})
    }

    try {
      const user = new User(req.body)
      user.password = await hashPassword(password)
      user.token = generateToken()
      await user.save()

      await AuthEmail.sendConfirmationEmail({
        name: user.name,
        email: user.email,
        token: user.token
      })

      res.json('Usuario creado correctamente')
    } catch (error) {
      // console.log(error)
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static confirmAccount = async (req: Request, res: Response) => {
    const { token } = req.body

    const user = await User.findOne({where: {token}})

    if(!user){
      const error = new Error('Token no válido')
      return res.status(401).json({error: error.message})
    }

    user.confirmed = true
    user.token = ''
    await user.save()

    res.json('Cuenta confirmada correctamente')
  }
}