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

function useBoth() {
  return { harvests: useHarvests(), catalog: useCatalog() }
}

describe('H6: pausar y reanudar sincroniza el catálogo', () => {
  it('al reanudar una cosecha pausada vuelve al catálogo', () => {
    const { result } = renderHook(useBoth, { wrapper: Wrapper })
    act(() => {
      result.current.harvests.setStatus('tomate-chonto', 'pausado')
    })
    expect(result.current.catalog.byId('tomate-chonto')).toBeUndefined()
    act(() => {
      result.current.harvests.setStatus('tomate-chonto', 'activo')
    })
    expect(result.current.catalog.byId('tomate-chonto')).toMatchObject({
      id: 'tomate-chonto',
      stock: 250,
    })
  })
})
