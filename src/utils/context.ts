import { Response } from 'express'
import { Budget } from '../models/Budget.js'
import { User } from '../models/User.js'

export interface BudgetContext {
  budget: Budget,
  user: User
}

export const getBudgetContext = (res: Response): BudgetContext => {
  return res.locals as BudgetContext
}