import type { Request, Response } from 'express'
import { Budget } from '../models/Budget.js'
import { Expense } from '../models/Expense.js'

export class ExpenseController {

  static create = async (req: Request, res: Response<any, {budget: Budget}>) => {
    try {
      const expense = new Expense(req.body)
      expense.budgetId = res.locals.budget.id

      await expense.save()
      res.status(201).json('Gasto agregado correctamente')
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static getById = async (req: Request, res: Response<any, {expense: Expense}>) => {
    const expense = res.locals.expense
    return res.status(200).json(expense)
  }

  static update = async (req: Request, res: Response<any, {expense: Expense}>) => {
    const expense = res.locals.expense
    await expense.update(req.body)
    res.json('Gasto actualizado correctamente')
  }

  static delete = async (req: Request, res: Response<any, {expense: Expense}>) => {
    const expense = res.locals.expense
    await expense.destroy()
    res.json('Gasto eliminado correctamente')
  }
}