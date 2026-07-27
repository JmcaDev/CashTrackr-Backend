import { Request, Response } from 'express'
import { Budget } from '../models/Budget.js'


export class BudgetController {
  static getAll = async (req: Request, res: Response) => {
    try {
      const budgets = await Budget.findAll({
        order: [
          ['createdAt', 'DESC']
        ]
        //todo: filtrar por el usuario
      })
      res.status(200).json(budgets)
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static create = async (req: Request, res: Response) => {
    try {
      const budget = new Budget(req.body)
      await budget.save()
      res.status(201).json('Presupuesto creado correctamente')
    } catch (error) {
      res.status(500).json({error: 'Hubo un error'})
    }
  }

  static getById = async (req: Request<{id: string}>, res: Response<any, {budget: Budget}>) => {
    return res.status(200).json(res.locals.budget)
  }

  static update = async (req: Request<{id: string}>, res: Response<any, {budget: Budget}>) => {
    const budget = res.locals.budget
    await budget.update(req.body)
    res.json('Presupuesto actualizado correctamente')
  }

  static delete = async (req: Request<{id: string}>, res: Response<any, {budget: Budget}>) => {
    const budget = res.locals.budget
    await budget.destroy()
    return res.json('Presupuesto eliminado correctamente')
  }
}