import jwt, { type JwtPayload } from 'jsonwebtoken'

export interface UserTokenPayload extends JwtPayload {
  id: string | number
}

export const generateJWT = (id: string | number): string => {
  const secret = process.env.JWT_SECRET
  if(!secret){
    throw new Error('Variable de entorno JWT_SECRET no configurada')
  }

  const token = jwt.sign({id}, secret, {
    expiresIn: '30d'
  })
  return token
}