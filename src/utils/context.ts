import { Response } from 'express'
import { Budget } from '../models/Budget.js'
import { User } from '../models/User.js'
import { Expense } from '../models/Expense.js'

export interface AuthenticatedContext {
  user: User
}

export interface BudgetContext extends AuthenticatedContext {
  budget: Budget
}

export interface ExpenseContext extends BudgetContext {
  expense: Expense
}

export const getUserContext = (res: Response): User => {
  return res.locals.user as User
}

export const getBudgetContext = (res: Response): BudgetContext => {
  return{
    user: res.locals.user as User,
    budget: res.locals.budget as Budget
  }
}

export const getExpenseContext = (res: Response): ExpenseContext => {
  return {
    user: res.locals.user as User,
    budget: res.locals.budget as Budget,
    expense: res.locals.expense as Expense
  }
}