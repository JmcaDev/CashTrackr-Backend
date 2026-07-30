import { Router } from 'express'
import { body, param } from 'express-validator'
import { AuthController } from '../controllers/AuthController.js'
import { handleInputErrors } from '../middleware/validation.js'
import { limiter } from '../config/limiter.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()
router.use(limiter)

router.post('/register',
  body('name').notEmpty().withMessage('El nombre no puede ir vacio'),
  body('password').isLength({min: 8}).withMessage('La contraseña es muy corta, mínimo son 8 caracteres'),
  body('email').isEmail().toLowerCase().trim().withMessage('Email no válido'),
  handleInputErrors, 
  AuthController.register
)

router.post('/confirm-account',
  body('token')
    .notEmpty()
    .isLength({min: 6, max: 6})
    .withMessage('Token no válido'),
  handleInputErrors,
  AuthController.confirmAccount
)

router.post('/login',
  body('email').isEmail().toLowerCase().trim().withMessage('Email no válido'),
  body('password').notEmpty().withMessage('La contraseña es obligatorio'),
  handleInputErrors,
  AuthController.login
)

router.post('/forgot-password',
  body('email').isEmail().toLowerCase().trim().withMessage('Email no válido'),
  handleInputErrors,
  AuthController.forgotPassword
)

router.post('/validate-token',
  body('token')
    .notEmpty()
    .isLength({min: 6, max: 6})
    .withMessage('Token no válido'),
  handleInputErrors,
  AuthController.validateToken
)

router.post('/reset-password/:token',
  param('token')
    .notEmpty()
    .isLength({min: 6, max: 6})
    .withMessage('Token no válido'),
  body('password').isLength({min: 8}).withMessage('La contraseña es muy corta, mínimo son 8 caracteres'),
  handleInputErrors,
  AuthController.resetPasswordWithToken
)

router.get('/user',
  authenticate,
  AuthController.user
)

router.post('/update-password',
  authenticate,
  body('current_password').notEmpty().withMessage('La contraseña actual es obligatorio'),
  body('new_password').isLength({min: 8}).withMessage('La contraseña nueva es muy corta, mínimo son 8 caracteres'),
  handleInputErrors,
  AuthController.updateCurrentUserPassword
)

router.post('/check-password',
  authenticate,
  body('password').notEmpty().withMessage('La contraseña es obligatorio'),
  handleInputErrors,
  AuthController.checkUserPassword
)

export default router