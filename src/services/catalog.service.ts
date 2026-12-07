/**
 * Dominio del catálogo: datos quemados y reglas puras de stock.
 * Aquí no hay React, ni almacenamiento, ni HTTP: solo reglas de negocio.
 */
import { DomainError } from './domain-error'
import type { Product } from '../types/catalog.contract'

/** El primer productor de la lista es el productor de demostración (Finca El Porvenir). */
export const SEED_PRODUCTS: Product[] = [
  { id: 'tomate-chonto', name: 'Tomate chonto', category: 'hortalizas', farm: 'Finca El Porvenir', price: 2400, stock: 250, badge: 'Cosechado hoy' },
  { id: 'lechuga-crespa', name: 'Lechuga crespa', category: 'hortalizas', farm: 'Vereda Santa Rosa', price: 1100, stock: 80, badge: 'Entrega mañana' },
  { id: 'papa-criolla', name: 'Papa criolla', category: 'hortalizas', farm: 'Finca La Esperanza', price: 1900, stock: 0, badge: 'Agotado' },
  { id: 'zanahoria', name: 'Zanahoria', category: 'hortalizas', farm: 'Finca El Roble', price: 1300, stock: 140, badge: 'Cosechado hoy' },
  { id: 'aguacate-hass', name: 'Aguacate hass', category: 'frutas', farm: 'Finca El Roble', price: 6000, stock: 120 },
  { id: 'banano-criollo', name: 'Banano criollo', category: 'frutas', farm: 'Finca La Esperanza', price: 1600, stock: 200 },
  { id: 'maiz-amarillo', name: 'Maíz amarillo', category: 'granos', farm: 'Finca El Porvenir', price: 900, stock: 300 },
  { id: 'frijol-cargamanto', name: 'Frijol cargamanto', category: 'granos', farm: 'Vereda Santa Rosa', price: 2800, stock: 150 },
]

export function getSeedProducts(): Product[] {
  return SEED_PRODUCTS.map((product) => ({ ...product }))
}

export function updateStock(products: Product[], productId: string, delta: number): Product[] {
  const index = products.findIndex((p) => p.id === productId)
  if (index === -1) {
    throw DomainError.notFound('El producto no existe en el catálogo')
  }
  const product = products[index]
  const next = product.stock + delta
  if (next < 0) {
    if (product.stock === 0) {
      throw DomainError.conflict(`El producto ${product.name} está Agotado`)
    }
    throw DomainError.conflict(`Solo hay ${product.stock} lb disponibles de ${product.name}`)
  }
  const updated = [...products]
  updated[index] = { ...product, stock: next }
  return updated
}

/** Aplica todas las deducciones o ninguna: un fallo parcial deja el catálogo intacto. */
export function applyStockDeductions(
  products: Product[],
  deductions: { productId: string; quantity: number }[],
): Product[] {
  let current = products
  for (const deduction of deductions) {
    current = updateStock(current, deduction.productId, -deduction.quantity)
  }
  return current
}
