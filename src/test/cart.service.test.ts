import { describe, expect, it } from 'vitest'
import {
  addItem,
  computeBreakdown,
  removeItem,
  setQuantity,
} from '../services/cart.service'
import type { Product } from '../types/catalog.contract'
import type { CartItem } from '../types/cart.contract'

const product: Product = {
  id: 'tomate-chonto',
  name: 'Tomate chonto',
  category: 'hortalizas',
  farm: 'Finca El Porvenir',
  price: 2400,
  stock: 250,
}

const item: CartItem = {
  productId: 'tomate-chonto',
  name: 'Tomate chonto',
  farm: 'Finca El Porvenir',
  unitPrice: 2400,
  quantity: 20,
}

describe('cart.service', () => {
  it('adds a new product as a cart item', () => {
    const items = addItem([], product, 20)
    expect(items).toEqual([item])
  })

  it('merges the quantity when the product already exists', () => {
    const items = addItem([item], product, 10)
    expect(items).toHaveLength(1)
    expect(items[0].quantity).toBe(30)
  })

  it('rejects adding more than the available stock', () => {
    expect(() => addItem([], product, 300)).toThrowError(/Solo hay 250/)
  })

  it('merges up to the stock cap and rejects beyond it', () => {
    expect(() => addItem([item], product, 231)).toThrowError(/Solo hay 250/)
  })

  it('sets a quantity and removes the item when it reaches zero', () => {
    const updated = setQuantity([item], 'tomate-chonto', 25)
    expect(updated[0].quantity).toBe(25)
    const emptied = setQuantity([item], 'tomate-chonto', 0)
    expect(emptied).toHaveLength(0)
  })

  it('removes an item by product id', () => {
    const other: CartItem = { ...item, productId: 'lechuga-crespa', name: 'Lechuga crespa', farm: 'Vereda Santa Rosa', unitPrice: 1100 }
    const items = removeItem([item, other], 'tomate-chonto')
    expect(items).toEqual([other])
  })

  it('computes the breakdown with first-order discount', () => {
    const breakdown = computeBreakdown([item], true)
    expect(breakdown).toEqual({
      totalWeight: 20,
      subtotal: 48000,
      freight: 9500,
      discount: 5000,
      total: 52500,
    })
  })

  it('computes the breakdown without discount for returning customers', () => {
    const breakdown = computeBreakdown([item], false)
    expect(breakdown.total).toBe(57500)
    expect(breakdown.discount).toBe(0)
  })

  it('computes the breakdown for several items', () => {
    const lettuce: CartItem = { ...item, productId: 'lechuga-crespa', name: 'Lechuga crespa', farm: 'Vereda Santa Rosa', unitPrice: 1100, quantity: 35 }
    const breakdown = computeBreakdown([item, lettuce], true)
    expect(breakdown.totalWeight).toBe(55)
    expect(breakdown.subtotal).toBe(48000 + 38500)
    expect(breakdown.total).toBe(48000 + 38500 + 9500 - 5000)
  })
})
