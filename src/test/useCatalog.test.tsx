import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { CatalogProvider, useCatalog } from '../hooks/useCatalog'

function wrapper({ children }: { children: ReactNode }) {
  return <CatalogProvider>{children}</CatalogProvider>
}

describe('useCatalog', () => {
  it('throws when used outside its provider', () => {
    expect(() => renderHook(() => useCatalog())).toThrow('useCatalog debe usarse dentro de CatalogProvider')
  })

  it('starts with the seeded products and filters by category', () => {
    const { result } = renderHook(() => useCatalog(), { wrapper })
    expect(result.current.products.length).toBeGreaterThanOrEqual(6)
    const fruits = result.current.byCategory('frutas')
    expect(fruits.every((p) => p.category === 'frutas')).toBe(true)
    expect(result.current.byId('tomate-chonto')?.name).toBe('Tomate chonto')
    expect(result.current.byId('no-existe')).toBeUndefined()
  })

  it('applies stock deductions atomically', () => {
    const { result } = renderHook(() => useCatalog(), { wrapper })
    const deductions = [{ productId: 'tomate-chonto', quantity: 20 }]
    act(() => {
      result.current.applyDeductions(deductions)
    })
    expect(result.current.byId('tomate-chonto')?.stock).toBe(230)
  })

  it('keeps the stock untouched when a deduction fails', () => {
    const { result } = renderHook(() => useCatalog(), { wrapper })
    const deductions = [
      { productId: 'tomate-chonto', quantity: 20 },
      { productId: 'papa-criolla', quantity: 5 },
    ]
    expect(() => result.current.applyDeductions(deductions)).toThrowError()
    expect(result.current.byId('tomate-chonto')?.stock).toBe(250)
  })
})
