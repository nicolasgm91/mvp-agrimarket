import { describe, expect, it } from 'vitest'
import { createOrder } from '../services/order.service'
import { getSeedProducts } from '../services/catalog.service'
import type { CartItem } from '../types/cart.contract'

const items: CartItem[] = [
  {
    productId: 'tomate-chonto',
    name: 'Tomate chonto',
    farm: 'Finca El Porvenir',
    unitPrice: 2400,
    quantity: 20,
  },
  {
    productId: 'lechuga-crespa',
    name: 'Lechuga crespa',
    farm: 'Vereda Santa Rosa',
    unitPrice: 1100,
    quantity: 35,
  },
]

describe('order.service', () => {
  it('creates an order with a comprobante number and the full breakdown', () => {
    const order = createOrder({ items, products: getSeedProducts(), firstOrder: true, sequence: 482 })
    expect(order.id).toBe('AGM-2026-000482')
    expect(order.producer).toBe('Finca El Porvenir')
    expect(order.breakdown).toEqual({
      totalWeight: 55,
      subtotal: 86500,
      freight: 9500,
      discount: 5000,
      total: 91000,
    })
    expect(order.deliveryWindow).toBeTruthy()
  })

  it('rejects the order when an item exceeds the available stock', () => {
    const overStock = [{ ...items[0], quantity: 300 }]
    expect(() =>
      createOrder({ items: overStock, products: getSeedProducts(), firstOrder: true, sequence: 1 }),
    ).toThrowError(/Solo hay 250/)
  })

  it('rejects the order for an unknown product', () => {
    const unknown = [{ ...items[0], productId: 'no-existe' }]
    expect(() =>
      createOrder({ items: unknown, products: getSeedProducts(), firstOrder: true, sequence: 1 }),
    ).toThrowError()
  })
})
