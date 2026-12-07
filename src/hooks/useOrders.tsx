import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Order } from '../types/order.contract'
import { orderListSchema } from '../types/order.contract'
import { readStored, writeStored } from '../services/storage.service'

const FALLBACK_ERROR = 'useOrders debe usarse dentro de OrdersProvider'
const ORDERS_STORAGE_KEY = 'agrimarket.orders'

/** The prototype shows comprobante AGM-2026-000482 as the first order of the demo. */
const FIRST_ORDER_SEQUENCE = 482

interface OrdersContextValue {
  orders: Order[]
  hasOrders: boolean
  addOrder: (order: Order) => void
  nextSequence: () => number
}

const OrdersContext = createContext<OrdersContextValue | null>(null)

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(
    () => readStored(ORDERS_STORAGE_KEY, orderListSchema) ?? [],
  )

  useEffect(() => {
    writeStored(ORDERS_STORAGE_KEY, orders)
  }, [orders])

  const addOrder = (order: Order) => setOrders((current) => [...current, order])

  const nextSequence = () => FIRST_ORDER_SEQUENCE + orders.length

  return (
    <OrdersContext.Provider
      value={{ orders, hasOrders: orders.length > 0, addOrder, nextSequence }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error(FALLBACK_ERROR)
  return ctx
}
