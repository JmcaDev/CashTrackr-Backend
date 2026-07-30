import { Request, Response } from 'express'
import { Budget } from '../models/Budget.js'
import { Expense } from '../models/Expense.js'
import { getBudgetContext } from '../utils/context.js'


export class BudgetController {
  static getAll = async (req: Request, res: Response) => {
    try {
      const budgets = await Budget.findAll({
        order: [
          ['createdAt', 'DESC']
        ],
        where: {
          userId: res.locals.user.id
        }
      })
      res.status(200).json(budgets)
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static create = async (req: Request, res: Response) => {
    try {
      const budget = new Budget(req.body)
      budget.userId = res.locals.user.id
      await budget.save()
      res.status(201).json('Presupuesto creado correctamente')
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static getById = async (req: Request, res: Response) => {
    try {
      const { budget } = getBudgetContext(res)

      const budgetWithExpenses = await Budget.findByPk(budget.id, {
        include: [Expense]
      })
      return res.status(200).json(budgetWithExpenses)

    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }

  static update = async (req: Request, res: Response) => {
    try {
      const { budget } = getBudgetContext(res)
      await budget.update(req.body)

      return res.status(200).json('Presupuesto actualizado correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }

  static delete = async (req: Request, res: Response) => {
    try {
      const { budget } = getBudgetContext(res)
      await budget.destroy()

      return res.status(200).json('Presupuesto eliminado correctamente')
    } catch (error) {
      return res.status(500).json({error: 'Hubo un error'})
    }
  }
}