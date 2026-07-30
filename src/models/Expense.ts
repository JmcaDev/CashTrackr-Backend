import { Table, Column, Model, DataType, ForeignKey, BelongsTo, AllowNull } from 'sequelize-typescript'
import { Budget as BudgetModel } from './Budget.js'
import type { Budget } from './Budget.js'

@Table({
  tableName: 'expenses'
})

export class Expense extends Model {
  @AllowNull(false)
  @Column({
    type: DataType.STRING(100)
  })
  declare name: string

  @AllowNull(false)
  @Column({
    type: DataType.DECIMAL
  })
  declare amount: number

  @ForeignKey(() => BudgetModel)
  @Column({
    type: DataType.INTEGER
  })
  declare budgetId: number

  @BelongsTo(() => BudgetModel)
  declare budget: Budget
}