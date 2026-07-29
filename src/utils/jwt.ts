import jwt from 'jsonwebtoken'

export const generateJWT = (id: string) => {
  const secret = process.env.JWT_SECRET
  if(!secret){
    throw new Error('Variable de entorno JWT_SECRET no configurada')
  }

  const token = jwt.sign({id}, secret, {
    expiresIn: '30d'
  })
  return token
}