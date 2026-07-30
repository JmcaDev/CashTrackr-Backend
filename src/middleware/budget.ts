import type { Request, Response, NextFunction, RequestParamHandler } from "express";
import { body, param, validationResult } from "express-validator";
import { Budget } from "../models/Budget.js";
import { User } from "../models/User.js";
import { getBudgetContext } from "../utils/context.js";

export const validateBudgetId = async (req: Request, res: Response, next: NextFunction) => {
  await param('budgetId')
    .isInt()
    .withMessage('ID no válido')
    .custom((value) => value > 0)
    .withMessage('ID no válido')
    .run(req);
  next();
};

export const validateBudgetExists: RequestParamHandler = async (req: Request, res: Response, next: NextFunction, budgetId: string) => {
  try {
    const budget = await Budget.findByPk(budgetId);

    if (!budget) {
      const error = new Error("Presupuesto no encontrado");
      return res.status(404).json({ error: error.message });
    }

    res.locals.budget = budget
    next();
  } catch (error) {
    res.status(500).json({ error: "Hubo un error" });
  }
};

export const validateBudgetInput = async (req: Request, res: Response, next: NextFunction) => {
  await body('name')
      .notEmpty().withMessage('El nombre del presupuesto es obligatorio')
      .run(req)
  await body('amount')
    .notEmpty().withMessage('La cantidad no puede ir vacia')
    .isNumeric().withMessage('Cantidad no valida')
    .custom((value) => value > 0).withMessage('El presupuesto debe ser mayor a 0')
    .run(req)
  next();
}

export const hasAccess: RequestParamHandler = async (req: Request, res: Response, next: NextFunction) => {
  const { budget, user } = getBudgetContext(res)

  if(budget.userId !== user.id){
    const error = new Error('Acción no válida')
    return res.status(403).json({error: error.message})
  }

  next()
}