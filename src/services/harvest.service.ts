/**
 * Dominio de cosechas: el wizard del productor publica una cosecha que se
 * convierte en producto del catálogo. Solo reglas puras: sin React, sin almacenamiento.
 */
import { DomainError } from './domain-error'
import { harvestToProduct } from './harvest-mapping'
import type { Product } from '../types/catalog.contract'
import type { Harvest, HarvestStatus } from '../types/harvest.contract'

export { harvestToProduct }

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export interface CreateHarvestInput {
  name: string
  quantity: number
  price: number
}

export function createHarvest({ name, quantity, price }: CreateHarvestInput): Harvest {
  if (!name.trim()) {
    throw DomainError.badRequest('Elige qué cosechaste')
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    throw DomainError.badRequest('La cantidad debe ser mayor que cero')
  }
  if (!Number.isFinite(price) || price <= 0) {
    throw DomainError.badRequest('El precio debe ser mayor que cero')
  }
  return {
    id: slugify(name.trim()),
    name: name.trim(),
    category: 'hortalizas',
    farm: 'Finca El Porvenir',
    price,
    stock: Math.floor(quantity),
    status: 'activo',
  }
}

export function setHarvestStatus(harvests: Harvest[], id: string, status: HarvestStatus): Harvest[] {
  const index = harvests.findIndex((harvest) => harvest.id === id)
  if (index === -1) {
    throw DomainError.notFound('La cosecha no existe')
  }
  const updated = [...harvests]
  updated[index] = { ...harvests[index], status }
  return updated
}

export interface UpdateHarvestInput {
  price?: number
  stock?: number
}

export function updateHarvest(harvests: Harvest[], id: string, changes: UpdateHarvestInput): Harvest[] {
  const index = harvests.findIndex((harvest) => harvest.id === id)
  if (index === -1) {
    throw DomainError.notFound('La cosecha no existe')
  }
  const harvest = harvests[index]
  const price = changes.price ?? harvest.price
  const stock = changes.stock ?? harvest.stock
  if (price <= 0) {
    throw DomainError.badRequest('El precio debe ser mayor que cero')
  }
  if (stock < 0) {
    throw DomainError.badRequest('El stock no puede ser negativo')
  }
  const status: HarvestStatus = stock === 0 ? 'agotado' : harvest.status === 'agotado' ? 'activo' : harvest.status
  const updated = [...harvests]
  updated[index] = { ...harvest, price, stock, status }
  return updated
}

export function publishHarvestToCatalog(products: Product[], harvest: Harvest): Product[] {
  const product = harvestToProduct(harvest)
  const index = products.findIndex((p) => p.id === product.id)
  if (index === -1) return [...products, product]
  const updated = [...products]
  updated[index] = product
  return updated
}
