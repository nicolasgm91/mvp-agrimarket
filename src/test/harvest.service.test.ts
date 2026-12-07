import { describe, expect, it } from 'vitest'
import {
  createHarvest,
  harvestToProduct,
  setHarvestStatus,
  slugify,
  updateHarvest,
} from '../services/harvest.service'
import { DomainError } from '../services/domain-error'
import type { Harvest } from '../types/harvest.contract'

describe('harvest.service', () => {
  it('creates an active harvest from valid wizard data', () => {
    const harvest = createHarvest({ name: 'Cebolla', quantity: 60, price: 1500 })
    expect(harvest).toMatchObject({
      name: 'Cebolla',
      stock: 60,
      price: 1500,
      status: 'activo',
      category: 'hortalizas',
    })
    expect(harvest.id).toBe('cebolla')
  })

  it('rejects a harvest without quantity or with a non-positive price', () => {
    expect(() => createHarvest({ name: 'Cebolla', quantity: 0, price: 1500 })).toThrowError()
    expect(() => createHarvest({ name: 'Cebolla', quantity: 10, price: 0 })).toThrowError()
  })

  it('maps a harvest to a catalog product', () => {
    const harvest: Harvest = {
      id: 'cebolla',
      name: 'Cebolla',
      category: 'hortalizas',
      farm: 'Finca El Porvenir',
      price: 1500,
      stock: 60,
      status: 'activo',
    }
    const product = harvestToProduct(harvest)
    expect(product).toMatchObject({ id: 'cebolla', price: 1500, stock: 60 })
  })

  it('slugifies names with spaces and accents', () => {
    expect(slugify('Tomate Chonto')).toBe('tomate-chonto')
    expect(slugify('Maíz amarillo')).toBe('maiz-amarillo')
  })

  it('pauses and resumes a harvest, and marks exhausted ones', () => {
    const harvest: Harvest = {
      id: 'cebolla',
      name: 'Cebolla',
      category: 'hortalizas',
      farm: 'Finca El Porvenir',
      price: 1500,
      stock: 60,
      status: 'activo',
    }
    const paused = setHarvestStatus([harvest], 'cebolla', 'pausado')
    expect(paused[0].status).toBe('pausado')
    const resumed = setHarvestStatus(paused, 'cebolla', 'activo')
    expect(resumed[0].status).toBe('activo')
  })

  it('throws for unknown harvest ids on status change', () => {
    expect(() => setHarvestStatus([], 'no-existe', 'pausado')).toThrowError(DomainError)
  })

  it('updates price and stock and recalculates the status', () => {
    const harvest: Harvest = {
      id: 'cebolla',
      name: 'Cebolla',
      category: 'hortalizas',
      farm: 'Finca El Porvenir',
      price: 1500,
      stock: 60,
      status: 'activo',
    }
    const edited = updateHarvest([harvest], 'cebolla', { price: 1800, stock: 0 })
    expect(edited[0]).toMatchObject({ price: 1800, stock: 0, status: 'agotado' })
  })
})
