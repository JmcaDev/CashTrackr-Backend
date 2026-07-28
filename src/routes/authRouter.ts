import { Router } from 'express'
import { body } from 'express-validator'
import { AuthController } from '../controllers/AuthController.js'
import { handleInputErrors } from '../middleware/validation.js'
import { limiter } from '../config/limiter.js'

const router = Router()

router.post('/register',
  body('name').notEmpty().withMessage('El nombre no puede ir vacio'),
  body('password').isLength({min: 8}).withMessage('El password es muy corto, mínimo son 8 caracteres'),
  body('email').isEmail().withMessage('Email no válido'),
  handleInputErrors, 
  AuthController.register
)

router.post('/confirm-account',
  limiter,
  body('token')
    .notEmpty()
    .isLength({min: 6, max: 6})
    .withMessage('Token no válido'),
  handleInputErrors,
  AuthController.confirmAccount
)

export default router