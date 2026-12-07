/**
 * Dominio de pedidos: valida el carrito contra el stock actual y emite el
 * comprobante de despacho que exige la HU-02.
 */
import { DomainError } from './domain-error'
import type { Product } from '../types/catalog.contract'
import type { CartItem, CartBreakdown } from '../types/cart.contract'
import type { Order } from '../types/order.contract'
import { computeBreakdown } from './cart.service'

export const DELIVERY_WINDOW = 'Entrega programada: mañana, 6:00-9:00 a.m.'

export function formatComprobanteId(sequence: number): string {
  return `AGM-2026-${String(sequence).padStart(6, '0')}`
}

export interface CreateOrderInput {
  items: CartItem[]
  products: Product[]
  firstOrder: boolean
  sequence: number
}

export function createOrder({ items, products, firstOrder, sequence }: CreateOrderInput): Order {
  if (items.length === 0) {
    throw DomainError.badRequest('El carrito está vacío')
  }
  const deductions: { productId: string; quantity: number }[] = []
  let producer = ''
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId)
    if (!product) {
      throw DomainError.notFound('El producto ya no está disponible en el catálogo')
    }
    if (item.quantity > product.stock) {
      throw DomainError.conflict(
        `Solo hay ${product.stock} lb disponibles de ${product.name}. Ajusta la cantidad`,
      )
    }
    deductions.push({ productId: product.id, quantity: item.quantity })
    if (!producer) producer = product.farm
  }
  const breakdown: CartBreakdown = computeBreakdown(items, firstOrder)
  return {
    id: formatComprobanteId(sequence),
    items,
    breakdown,
    producer,
    deliveryWindow: DELIVERY_WINDOW,
  }
}
