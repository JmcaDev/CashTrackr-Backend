import { Router } from 'express'

import { BudgetController } from '../controllers/BudgetController.js'
import { handleInputErrors } from '../middleware/validation.js'
import { validateBudgetExists, validateBudgetId, validateBudgetInput } from '../middleware/budget.js'

const router = Router()

router.param('budgetId', validateBudgetId)
router.param('budgetId', validateBudgetExists)

router.get('/', BudgetController.getAll)

router.get('/:budgetId',BudgetController.getById)

router.post('/', 
  validateBudgetInput,
  handleInputErrors,
  BudgetController.create
)

router.put('/:budgetId',
  validateBudgetInput,
  handleInputErrors,
  BudgetController.update
)

router.delete('/:budgetId',BudgetController.delete)

export default router