import { Router } from 'express'

import { BudgetController } from '../controllers/BudgetController.js'
import { ExpenseController } from '../controllers/ExpenseController.js'
import { handleInputErrors } from '../middleware/validation.js'
import { hasAccess, validateBudgetExists, validateBudgetId, validateBudgetInput } from '../middleware/budget.js'
import { validateExpenseExists, validateExpenseId, validateExpensetInput } from '../middleware/expense.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate)

router.param('budgetId', validateBudgetId)
router.param('budgetId', validateBudgetExists)
router.param('budgetId', hasAccess)

router.param('expenseId', validateExpenseId)
router.param('expenseId', validateExpenseExists)

/** Router for budgets */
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

/** Route for expenses */
router.post('/:budgetId/expenses', 
  validateExpensetInput, 
  handleInputErrors,
  ExpenseController.create
)

router.get('/:budgetId/expenses/:expenseId', 
  handleInputErrors,
  ExpenseController.getById
)

router.put('/:budgetId/expenses/:expenseId',
  validateExpensetInput,
  handleInputErrors,
  ExpenseController.update
)

router.delete('/:budgetId/expenses/:expenseId',
  handleInputErrors,
  ExpenseController.delete
)

export default router