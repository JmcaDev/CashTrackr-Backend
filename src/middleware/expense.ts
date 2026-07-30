import type { Request, Response, NextFunction, RequestParamHandler } from "express";
import { body, param } from "express-validator";
import { Expense } from "../models/Expense.js";
import { getBudgetContext } from "../utils/context.js";

export const validateExpensetInput = async (req: Request, res: Response, next: NextFunction) => {
  await body('name')
      .notEmpty().withMessage('El nombre del gasto es obligatorio')
      .run(req)
  await body('amount')
    .notEmpty().withMessage('La cantidad no puede ir vacia')
    .isNumeric().withMessage('Cantidad no valida')
    .custom((value) => value > 0).withMessage('El gasto debe ser mayor a 0')
    .run(req)
  next();
}

export const validateExpenseId = async (req: Request, res: Response, next: NextFunction) => {
  await param('expenseId')
          .isInt()
          .custom((value) => value > 0)
          .withMessage('ID no válido')
          .run(req)
  next()
}

export const validateExpenseExists: RequestParamHandler = async (req: Request, res: Response, next: NextFunction, expenseId: string) => {
  try {
    const { budget } = getBudgetContext(res)
    const expense = await Expense.findByPk(expenseId);

    if (!expense) {
      const error = new Error("Gasto no encontrado");
      return res.status(404).json({ error: error.message });
    }

    if(expense.budgetId !== budget.id){
      const error = new Error("Acción no válida");
      return res.status(404).json({ error: error.message });
    }

    res.locals.expense = expense
    next();
  } catch (error) {
    res.status(500).json({ error: "Hubo un error" });
  }
}