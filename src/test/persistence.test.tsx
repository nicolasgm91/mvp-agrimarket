import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { CatalogProvider, useCatalog } from '../hooks/useCatalog'
import { CartProvider, useCart } from '../hooks/useCart'
import { OrdersProvider } from '../hooks/useOrders'
import { HarvestsProvider, useHarvests } from '../hooks/useHarvests'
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

function FullWrapper({ children }: { children: ReactNode }) {
  return (
    <CatalogProvider>
      <HarvestsProvider>
        <OrdersProvider>
          <CartProvider>{children}</CartProvider>
        </OrdersProvider>
      </HarvestsProvider>
    </CatalogProvider>
  )
}

describe('localStorage persistence', () => {
  it('persists catalog stock changes', () => {
    const { result } = renderHook(() => useCatalog(), { wrapper: FullWrapper })
    act(() => {
      result.current.applyDeductions([{ productId: 'tomate-chonto', quantity: 20 }])
    })
    const stored = JSON.parse(localStorage.getItem('agrimarket.catalog') ?? '[]')
    expect(stored.find((p: Product) => p.id === 'tomate-chonto').stock).toBe(230)
  })

  it('restores the catalog from storage instead of the seed', () => {
    localStorage.setItem('agrimarket.catalog', JSON.stringify([{ ...tomato, stock: 100 }]))
    const { result } = renderHook(() => useCatalog(), { wrapper: FullWrapper })
    expect(result.current.byId('tomate-chonto')?.stock).toBe(100)
  })

  it('falls back to the seed when the stored catalog is invalid', () => {
    localStorage.setItem('agrimarket.catalog', 'not-json')
    const { result } = renderHook(() => useCatalog(), { wrapper: FullWrapper })
    expect(result.current.byId('tomate-chonto')?.stock).toBe(250)
  })

  it('persists the cart across provider trees', () => {
    const { result } = renderHook(() => useCart(), { wrapper: FullWrapper })
    act(() => {
      result.current.add(tomato, 20)
    })
    const stored = JSON.parse(localStorage.getItem('agrimarket.cart') ?? '[]')
    expect(stored).toHaveLength(1)
    expect(stored[0].quantity).toBe(20)
  })

  it('persists orders with their comprobante number', () => {
    const { result } = renderHook(() => useCart(), { wrapper: FullWrapper })
    act(() => {
      result.current.add(tomato, 20)
    })
    act(() => {
      result.current.checkout()
    })
    const stored = JSON.parse(localStorage.getItem('agrimarket.orders') ?? '[]')
    expect(stored).toHaveLength(1)
    expect((stored[0] as Order).id).toBe('AGM-2026-000482')
  })

  it('keeps the order sequence across sessions', () => {
    localStorage.setItem(
      'agrimarket.orders',
      JSON.stringify([
        {
          id: 'AGM-2026-000482',
          items: [
            {
              productId: 'tomate-chonto',
              name: 'Tomate chonto',
              farm: 'Finca El Porvenir',
              unitPrice: 2400,
              quantity: 20,
            },
          ],
          breakdown: { totalWeight: 20, subtotal: 48000, freight: 9500, discount: 5000, total: 52500 },
          producer: 'Finca El Porvenir',
          deliveryWindow: 'Entrega programada: mañana, 6:00-9:00 a.m.',
        },
      ]),
    )
    const { result } = renderHook(() => useCart(), { wrapper: FullWrapper })
    act(() => {
      result.current.add(tomato, 20)
    })
    let id = ''
    act(() => {
      id = result.current.checkout().id
    })
    expect(id).toBe('AGM-2026-000483')
  })

  it('persists published harvests', () => {
    const { result } = renderHook(() => useHarvests(), { wrapper: FullWrapper })
    act(() => {
      result.current.publish({ name: 'Cebolla', quantity: 60, price: 1500 })
    })
    const stored = JSON.parse(localStorage.getItem('agrimarket.harvests') ?? '[]')
    expect(stored.some((h: { name: string }) => h.name === 'Cebolla')).toBe(true)
  })
})
