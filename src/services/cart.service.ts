/**
 * Dominio del carrito: operaciones puras de ítems y desglose del pedido.
 * El flete y el descuento de primer pedido replican los valores del prototipo.
 */
import { DomainError } from './domain-error'
import type { Product } from '../types/catalog.contract'
import type { CartBreakdown, CartItem } from '../types/cart.contract'

export const FREIGHT_COST = 9500
export const FIRST_ORDER_DISCOUNT = 5000

export function addItem(items: CartItem[], product: Product, quantity: number): CartItem[] {
  const existing = items.find((item) => item.productId === product.id)
  const requested = (existing?.quantity ?? 0) + quantity
  if (requested > product.stock) {
    throw DomainError.conflict(`Solo hay ${product.stock} lb disponibles de ${product.name}`)
  }
  if (existing) {
    return items.map((item) =>
      item.productId === product.id ? { ...item, quantity: requested } : item,
    )
  }
  return [
    ...items,
    {
      productId: product.id,
      name: product.name,
      farm: product.farm,
      unitPrice: product.price,
      quantity,
    },
  ]
}

export function setQuantity(
  items: CartItem[],
  productId: string,
  quantity: number,
): CartItem[] {
  if (quantity <= 0) {
    return removeItem(items, productId)
  }
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity } : item,
  )
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.productId !== productId)
}

export function computeBreakdown(
  items: CartItem[],
  firstOrder: boolean,
): CartBreakdown {
  const totalWeight = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
  const discount = firstOrder ? FIRST_ORDER_DISCOUNT : 0
  return {
    totalWeight,
    subtotal,
    freight: items.length > 0 ? FREIGHT_COST : 0,
    discount,
    total: subtotal + (items.length > 0 ? FREIGHT_COST : 0) - discount,
  }
}
