import type { Request, Response } from 'express'
import { Budget } from '../models/Budget.js'
import { Expense } from '../models/Expense.js'
import { getBudgetContext, getExpenseContext } from '../utils/context.js'

export class ExpenseController {

  static create = async (req: Request, res: Response) => {
    try {
      const { budget } = getBudgetContext(res)
      const expense = new Expense(req.body)
      expense.budgetId = budget.id

      await expense.save()
      res.status(201).json('Gasto agregado correctamente')
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static getById = async (req: Request, res: Response) => {
    try {
      const { expense } = getExpenseContext(res)
      return res.status(200).json(expense)
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }

  static update = async (req: Request, res: Response) => {
    try {
      const { expense } = getExpenseContext(res)
      await expense.update(req.body)
      return res.status(200).json('Gasto actualizado correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }

  static delete = async (req: Request, res: Response) => {
    try {
      const { expense } = getExpenseContext(res)
      await expense.destroy()
      return res.status(200).json('Gasto eliminado correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }
}