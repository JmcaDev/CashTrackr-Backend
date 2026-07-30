import { transport } from "../config/nodemailer.js"

type EmailType = {
  name: string,
  email: string,
  token: string
}

export class AuthEmail {
  static sendConfirmationEmail = async (user: EmailType) => {
    try {
      const email = await transport.sendMail({
      from: 'CashTrackr <admin@cashtrackr.com>',
      to: user.email,
      subject: 'CashTrackr - Confirma tu cuenta',
      html: `<p>Hola: ${user.name}, has creado tu cuenta en CashTrackR, ya esta casi lista</p>
        <p>Visita el siguiente enlace:</p>
        <a href="#">Confirmar cuenta</a>
        <p>e ingresa el código: <b>${user.token}</b></p>`
      })

      console.log('Mensaje enviado:', email.messageId)
    } catch (error) {
      console.log('Error al enviar el email de confirmación:',error)
    }
  }

  static sendPasswordResetToken = async (user: EmailType) => {
    try {
      const email = await transport.sendMail({
      from: 'CashTrackr <admin@cashtrackr.com>',
      to: user.email,
      subject: 'CashTrackr - Reestablecer tu contraseña',
      html: `<p>Hola: ${user.name}, has solicitado reestablecer tu password</p>
        <p>Visita el siguiente enlace:</p>
        <a href="#">Reestablecer contraseña</a>
        <p>e ingresa el código: <b>${user.token}</b></p>`
      })

      console.log('Mensaje enviado:', email.messageId)
    } catch (error) {
      console.error('Error al enviar el email de reestablecimiento:', error)
    }
  }
}