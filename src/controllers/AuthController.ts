import type { Request, Response } from 'express'
import { User } from '../models/User.js'
import { checkPassword, hashPassword } from '../utils/auth.js'
import { generateToken } from '../utils/token.js'
import { AuthEmail } from '../emails/AuthEmail.js'
import { generateJWT } from '../utils/jwt.js'
import { getUserContext } from '../utils/context.js'

export class AuthController {
  static register = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body

      //Prevenir duplicados
      const userExists = await User.findOne({where: {email}})
      if(userExists){
        const error = new Error('Un usuario con ese email ya esta registrado')
        return res.status(409).json({error: error.message})
      }

      const user = new User(req.body)
      user.password = await hashPassword(password)
      user.token = generateToken()
      await user.save()

      await AuthEmail.sendConfirmationEmail({
        name: user.name,
        email: user.email,
        token: user.token
      })

      res.status(201).json('Usuario creado correctamente')
    } catch (error) {
      // console.log(error)
      res.status(500).json({error: 'Hubo un error al registrar el usuario'})
    }
  }

  static confirmAccount = async (req: Request, res: Response) => {
    try {
      const { token } = req.body

      if(!token){
        const error = new Error('Token no válido')
        return res.status(401).json({ error: error.message })
      }

      const user = await User.findOne({where: {token}})
      if(!user){
        const error = new Error('Token no válido')
        return res.status(401).json({ error: error.message })
      }

      user.confirmed = true
      user.token = ''
      await user.save()

      return res.json('Cuenta confirmada correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al confirmar la cuenta'})
    }
  }

  static login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body

      const user = await User.findOne({where: {email}})
      if(!user){
        const error = new Error('Credenciales no válidas')
        return res.status(401).json({error: error.message})
      }

      if(!user.confirmed){
        const error = new Error('La cuenta no ha sido confirmada')
        return res.status(401).json({error: error.message})
      }

      const isPasswordCorrect = await checkPassword(password, user.password)
      if(!isPasswordCorrect){
        const error = new Error('Credenciales no válidas')
        return res.status(401).json({error: error.message})
      }

      const token = generateJWT(user.id)
      return res.json(token)
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al iniciar sesión'})
    }
  }

  static forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body

      const user = await User.findOne({where: {email}})
      if(!user){
        const error = new Error('Si existe el usuario, se mandara un correo al email registrado')
        return res.status(404).json({error: error.message})
      }

      user.token = generateToken()
      await user.save()

      await AuthEmail.sendPasswordResetToken({
        name: user.name,
        email: user.email,
        token: user.token
      })

      return res.json('Revisa tu email para seguir las instrucciones')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al procesar la solicitud'})
    }
  }

  static validateToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.body

      if(!token){
        const error = new Error('Token no válido')
        return res.status(404).json({error: error.message})
      }

      const tokenExists = await User.findOne({where: {token}})
      if(!tokenExists){
        const error = new Error('Token no válido')
        return res.status(404).json({error: error.message})
      }

      return res.json('Token válido')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al validar el token'})
    }
  }

  static resetPasswordWithToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.params
      const { password } = req.body

      if(!token){
        const error = new Error('Token no válido')
        return res.status(404).json({error: error.message})
      }

      const user = await User.findOne({where: {token}})
      if(!user){
        const error = new Error('Token no válido')
        return res.status(404).json({error: error.message})
      }

      user.password = await hashPassword(password)
      user.token = ''
      await user.save()

      return res.json('Contraseña cambiada correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al actualizar la contraseña'})
    }
  }

  static user = async (req: Request, res: Response) => {
    res.json(getUserContext(res))
  }

  static updateCurrentUserPassword = async (req: Request, res: Response) => {
    try {
      const { current_password, new_password } = req.body
      const { id } = getUserContext(res)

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

      return res.json('Contraseña modificada correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al actualizar la contraseña'})
    }
  }

  static checkUserPassword = async (req: Request, res: Response) => {
    try {
      const { password } = req.body
      const { id } = getUserContext(res)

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

      return res.json('Contraseña correcta')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error al verificar la contraseña'})
    }
  }
}