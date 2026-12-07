import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { CatalogProvider, useCatalog } from '../hooks/useCatalog'
import { CartProvider, useCart } from '../hooks/useCart'
import { OrdersProvider, useOrders } from '../hooks/useOrders'
import type { Product } from '../types/catalog.contract'
import type { Order } from '../types/order.contract'

const tomato: Product = {
  id: 'tomate-chonto',
  name: 'Tomate chonto',
  category: 'hortalizas',
  farm: 'Finca El Porvenir',
  price: 2400,
  stock: 250,
}

const exhausted: Product = { ...tomato, id: 'papa-criolla', name: 'Papa criolla', stock: 0 }

function FullWrapper({ children }: { children: ReactNode }) {
  return (
    <CatalogProvider>
      <OrdersProvider>
        <CartProvider>{children}</CartProvider>
      </OrdersProvider>
    </CatalogProvider>
  )
}

function useAll() {
  return {
    cart: useCart(),
    catalog: useCatalog(),
    orders: useOrders(),
  }
}

describe('useCart', () => {
  it('throws when used outside its provider', () => {
    expect(() => renderHook(() => useCart())).toThrow('useCart debe usarse dentro de CartProvider')
  })

  it('adds products and exposes the item count and breakdown', () => {
    const { result } = renderHook(useAll, { wrapper: FullWrapper })
    act(() => {
      result.current.cart.add(tomato, 20)
    })
    expect(result.current.cart.items).toHaveLength(1)
    expect(result.current.cart.count).toBe(20)
    expect(result.current.cart.breakdown).toMatchObject({ subtotal: 48000, totalWeight: 20 })
  })

  it('updates quantities and removes items', () => {
    const { result } = renderHook(useAll, { wrapper: FullWrapper })
    act(() => {
      result.current.cart.add(tomato, 20)
      result.current.cart.setQuantity('tomate-chonto', 25)
    })
    expect(result.current.cart.count).toBe(25)
    act(() => {
      result.current.cart.removeItem('tomate-chonto')
    })
    expect(result.current.cart.items).toHaveLength(0)
  })

  it('checks out: issues the order, decrements stock and empties the cart', () => {
    const { result } = renderHook(useAll, { wrapper: FullWrapper })
    act(() => {
      result.current.cart.add(tomato, 20)
    })
    let orderId = ''
    act(() => {
      orderId = result.current.cart.checkout().id
    })
    expect(orderId).toBe('AGM-2026-000482')
    expect(result.current.cart.items).toHaveLength(0)
    expect(result.current.catalog.byId('tomate-chonto')?.stock).toBe(230)
    expect(result.current.orders.orders).toHaveLength(1)
  })

  it('applies the first-order discount only on the first checkout', () => {
    const { result } = renderHook(useAll, { wrapper: FullWrapper })
    act(() => {
      result.current.cart.add(tomato, 20)
    })
    act(() => {
      result.current.cart.checkout()
    })
    act(() => {
      result.current.cart.add(tomato, 10)
    })
    let second: Order | undefined
    act(() => {
      second = result.current.cart.checkout()
    })
    expect(second?.breakdown.discount).toBe(0)
    expect(second?.id).toBe('AGM-2026-000483')
  })

  it('rejects adding an exhausted product with a conflict error', () => {
    const { result } = renderHook(useAll, { wrapper: FullWrapper })
    expect(() => result.current.cart.add(exhausted, 1)).toThrowError(/Solo hay 0 lb/)
  })
})
