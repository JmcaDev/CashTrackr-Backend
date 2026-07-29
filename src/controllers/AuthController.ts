import type { Request, Response } from 'express'
import { User } from '../models/User.js'
import { checkPassword, hashPassword } from '../utils/auth.js'
import { generateToken } from '../utils/token.js'
import { AuthEmail } from '../emails/AuthEmail.js'
import { generateJWT } from '../utils/jwt.js'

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

  static login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    const user = await User.findOne({where: {email}})
    if(!user){
      const error = new Error('Usuario no encontrado')
      return res.status(404).json({error: error.message})
    }

    if(!user.confirmed){
      const error = new Error('La cuenta no ha sido confirmada')
      return res.status(403).json({error: error.message})
    }

    const isPasswordCorrect = await checkPassword(password, user.password)
    if(!isPasswordCorrect){
      const error = new Error('Contraseña incorrecta')
      return res.status(401).json({error: error.message})
    }

    const token = generateJWT(user.id)
    res.json(token)
  }

  static forgotPassword = async (req: Request, res: Response) => {
    const { email } = req.body

    const user = await User.findOne({where: {email}})
    if(!user){
      const error = new Error('Usuario no encontrado')
      return res.status(404).json({error: error.message})
    }

    user.token = generateToken()
    await user.save()

    await AuthEmail.sendPasswordResetToken({
      name: user.name,
      email: user.email,
      token: user.token
    })

    res.json('Revisa tu email para seguir las instrucciones')
  }

  static validateToken = async (req: Request, res: Response) => {
    const { token } = req.body

    const tokenExists = await User.findOne({where: {token}})
    if(!tokenExists){
      const error = new Error('Token no válido')
      return res.status(404).json({error: error.message})
    }

    res.json('token válido')
  }

  static resetPasswordWithToken = async (req: Request, res: Response) => {
    const { token } = req.params
    const { password } = req.body

    const user = await User.findOne({where: {token}})
    if(!user){
      const error = new Error('Token no válido')
      return res.status(404).json({error: error.message})
    }

    //Asignar nuevo password
    user.password = await hashPassword(password)
    user.token = ''
    await user.save()

    res.json('Contraseña cambiada exitosamente')
  }

  static user = async (req: Request, res: Response<any, {user: User}>) => {
    res.json(res.locals.user)
  }

  static updateCurrentUserPassword = async (req: Request, res: Response<any, {user: User}>) => {
    const {current_password, new_password} = req.body
    const { id } = res.locals.user

    const user = await User.findByPk(id)
    if(!user){
      const error = new Error('Usuario no encontrado')
      return res.status(404).json({error: error.message})
    }
    
    const isPasswordCorrect = await checkPassword(current_password, user.password)
    if(!isPasswordCorrect){
      const error = new Error('Contraseña actual incorrecta')
      return res.status(401).json({error: error.message})
    }

    user.password = await hashPassword(new_password)
    await user.save()

    res.json('Contraseña modificada correctamente')

  }

  static checkUserPassword = async (req: Request, res: Response<any, {user: User}>) => {
    const { password } = req.body
    const { id } = res.locals.user

    const user = await User.findByPk(id)
    if(!user){
      const error = new Error('Usuario no encontrado')
      return res.status(404).json({error: error.message})
    }
    
    const isPasswordCorrect = await checkPassword(password, user.password)
    if(!isPasswordCorrect){
      const error = new Error('Contraseña actual incorrecta')
      return res.status(401).json({error: error.message})
    }

    res.json('Contraseña correcta')
  }
}