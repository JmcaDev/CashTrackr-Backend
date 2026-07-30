import { Table, Column, Model, DataType, HasMany, Default, Unique, AllowNull } from 'sequelize-typescript'
import type { Budget } from './Budget.js'
import { Budget as BudgetModel } from './Budget.js'

@Table({
  tableName: 'users'
})

export class User extends Model{
  @AllowNull(false)
  @Column({
    type: DataType.STRING(50)
  })
  declare name: string

  @AllowNull(false)
  @Column({
    type: DataType.STRING(60)
  })
  declare password: string

  @Unique(true)
  @AllowNull(false)
  @Column({
    type: DataType.STRING(50)
  })
  declare email: string

  @Column({
    type: DataType.STRING(6)
  })
  declare token: string

  @Default(false)
  @Column({
    type: DataType.BOOLEAN
  })
  declare confirmed: boolean

  @HasMany(() => BudgetModel, {
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  })
  declare budgets: Budget[]
}