import { describe, expect, it } from 'vitest'
import {
  applyStockDeductions,
  getSeedProducts,
  updateStock,
} from '../services/catalog.service'
import { productSchema } from '../types/catalog.contract'

describe('catalog.service', () => {
  it('seeds products that satisfy the catalog contract', () => {
    const products = getSeedProducts()
    expect(products.length).toBeGreaterThanOrEqual(6)
    for (const product of products) {
      expect(() => productSchema.parse(product)).not.toThrow()
    }
  })

  it('seeds the prototype products with their exact data', () => {
    const products = getSeedProducts()
    const tomato = products.find((p) => p.id === 'tomate-chonto')
    expect(tomato).toMatchObject({ name: 'Tomate chonto', price: 2400, stock: 250 })
    const potato = products.find((p) => p.id === 'papa-criolla')
    expect(potato).toMatchObject({ stock: 0 })
  })

  it('deducts stock and returns a new array', () => {
    const products = getSeedProducts()
    const next = updateStock(products, 'tomate-chonto', -20)
    expect(next.find((p) => p.id === 'tomate-chonto')?.stock).toBe(230)
    expect(products.find((p) => p.id === 'tomate-chonto')?.stock).toBe(250)
  })

  it('rejects a deduction larger than the stock with a conflict error', () => {
    const products = getSeedProducts()
    expect(() => updateStock(products, 'lechuga-crespa', -100)).toThrowError(/Solo hay 80/)
  })

  it('rejects a deduction on an exhausted product', () => {
    const products = getSeedProducts()
    expect(() => updateStock(products, 'papa-criolla', -1)).toThrowError(/Agotado/)
  })

  it('rejects deductions for unknown products', () => {
    const products = getSeedProducts()
    expect(() => updateStock(products, 'no-existe', -1)).toThrowError()
  })

  it('applies several deductions atomically or not at all', () => {
    const products = getSeedProducts()
    const deductions = [
      { productId: 'tomate-chonto', quantity: 20 },
      { productId: 'papa-criolla', quantity: 5 },
    ]
    expect(() => applyStockDeductions(products, deductions)).toThrowError()
    expect(products.find((p) => p.id === 'tomate-chonto')?.stock).toBe(250)
  })
})
