import { Table, Column, DataType, HasMany, Model, AllowNull, ForeignKey, BelongsTo } from 'sequelize-typescript'
import { Expense as ExpenseModel } from './Expense.js'
import { User as UserModel } from './User.js'
import type { Expense } from './Expense.js'
import type { User } from './User.js'

@Table({
  tableName: 'budgets'
})

export class Budget extends Model {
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

  @HasMany(() => ExpenseModel, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  })
  declare expenses: Expense[]

  @ForeignKey(() => UserModel)
  @Column({
    type: DataType.INTEGER
  })
  declare userId: number

  @BelongsTo(() => UserModel)
  declare user: User
}