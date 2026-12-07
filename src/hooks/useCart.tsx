import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Product } from '../types/catalog.contract'
import type { CartItem, CartBreakdown } from '../types/cart.contract'
import { cartItemsSchema } from '../types/cart.contract'
import type { Order } from '../types/order.contract'
import {
  addItem,
  computeBreakdown,
  removeItem,
  setQuantity,
} from '../services/cart.service'
import { createOrder } from '../services/order.service'
import { readStored, writeStored } from '../services/storage.service'
import { useCatalog } from './useCatalog'
import { useOrders } from './useOrders'

const FALLBACK_ERROR = 'useCart debe usarse dentro de CartProvider'
const CART_STORAGE_KEY = 'agrimarket.cart'

interface CartContextValue {
  items: CartItem[]
  count: number
  breakdown: CartBreakdown
  add: (product: Product, quantity: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  checkout: () => Order
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(
    () => readStored(CART_STORAGE_KEY, cartItemsSchema) ?? [],
  )
  const itemsRef = useRef(items)
  const catalog = useCatalog()
  const orders = useOrders()

  useEffect(() => {
    writeStored(CART_STORAGE_KEY, items)
  }, [items])

  /** Aplica la operación pura contra la referencia espejo para que los errores
   * de validación se lancen de forma síncrona en el manejador, antes de actualizar el estado. */
  const commit = (next: CartItem[]) => {
    itemsRef.current = next
    setItems(next)
  }

  const add = (product: Product, quantity: number) =>
    commit(addItem(itemsRef.current, product, quantity))

  const updateQuantity = (productId: string, quantity: number) =>
    commit(setQuantity(itemsRef.current, productId, quantity))

  const remove = (productId: string) =>
    commit(removeItem(itemsRef.current, productId))

  const breakdown = useMemo(() => computeBreakdown(items, !orders.hasOrders), [items, orders.hasOrders])

  /** Valida el stock, emite el pedido, actualiza el catálogo y vacía el carrito. */
  const checkout = (): Order => {
    const order = createOrder({
      items,
      products: catalog.products,
      firstOrder: !orders.hasOrders,
      sequence: orders.nextSequence(),
    })
    catalog.applyDeductions(items.map((item) => ({ productId: item.productId, quantity: item.quantity })))
    orders.addOrder(order)
    commit([])
    return order
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, count, breakdown, add, setQuantity: updateQuantity, removeItem: remove, checkout }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error(FALLBACK_ERROR)
  return ctx
}
