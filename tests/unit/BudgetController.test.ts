import { describe, it, expect } from '@jest/globals'
import { createRequest, createResponse } from 'node-mocks-http'
import { BudgetController } from '../../src/controllers/BudgetController'
import { budgets } from '../mocks/budgets'
import { User } from '../../src/models/User'

describe('BudgetController.getAll', () => {
  it('Should retrieve 3 budgets', async () =>{
    const req = createRequest({
      method: 'GET',
      url: '/api/budgets',
      user: {id: 1}
    })
    const res = createResponse()

    await BudgetController.getAll(req, res)
  })
})