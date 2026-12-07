import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { CatalogProvider, useCatalog } from '../hooks/useCatalog'
import { HarvestsProvider, useHarvests } from '../hooks/useHarvests'

function Wrapper({ children }: { children: ReactNode }) {
  return (
    <CatalogProvider>
      <HarvestsProvider>{children}</HarvestsProvider>
    </CatalogProvider>
  )
}

describe('useHarvests', () => {
  it('throws when used outside its provider', () => {
    expect(() => renderHook(() => useHarvests())).toThrow('useHarvests debe usarse dentro de HarvestsProvider')
  })

  it('starts with the seeded producer harvests', () => {
    const { result } = renderHook(() => useHarvests(), { wrapper: Wrapper })
    expect(result.current.harvests.map((h) => h.name)).toEqual(
      expect.arrayContaining(['Tomate chonto', 'Lechuga crespa', 'Papa criolla']),
    )
  })

  it('publishes a new harvest and adds it to the catalog', () => {
    const { result } = renderHook(
      () => ({ harvests: useHarvests(), catalog: useCatalog() }),
      { wrapper: Wrapper },
    )
    act(() => {
      result.current.harvests.publish({ name: 'Cebolla', quantity: 60, price: 1500 })
    })
    expect(result.current.harvests.harvests.some((h) => h.name === 'Cebolla')).toBe(true)
    expect(result.current.catalog.byId('cebolla')).toMatchObject({ stock: 60, price: 1500 })
  })

  it('pauses a harvest and hides it from the catalog', () => {
    const { result } = renderHook(
      () => ({ harvests: useHarvests(), catalog: useCatalog() }),
      { wrapper: Wrapper },
    )
    act(() => {
      result.current.harvests.setStatus('tomate-chonto', 'pausado')
    })
    expect(result.current.harvests.harvests.find((h) => h.id === 'tomate-chonto')?.status).toBe('pausado')
    expect(result.current.catalog.byId('tomate-chonto')).toBeUndefined()
  })

  it('edits price and stock and updates the catalog', () => {
    const { result } = renderHook(
      () => ({ harvests: useHarvests(), catalog: useCatalog() }),
      { wrapper: Wrapper },
    )
    act(() => {
      result.current.harvests.edit('tomate-chonto', { price: 2600, stock: 200 })
    })
    expect(result.current.harvests.harvests.find((h) => h.id === 'tomate-chonto')).toMatchObject({
      price: 2600,
      stock: 200,
    })
    expect(result.current.catalog.byId('tomate-chonto')).toMatchObject({ price: 2600 })
  })
})
