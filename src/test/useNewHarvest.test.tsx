import { act, renderHook } from '@testing-library/react'
import { CatalogProvider } from '../hooks/useCatalog'
import { HarvestsProvider } from '../hooks/useHarvests'
import { useNewHarvest } from '../hooks/useNewHarvest'

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <CatalogProvider>
      <HarvestsProvider>{children}</HarvestsProvider>
    </CatalogProvider>
  )
}

describe('useNewHarvest', () => {
  it('walks the three steps of the wizard', () => {
    const { result } = renderHook(() => useNewHarvest(), { wrapper: Wrapper })
    expect(result.current.step).toBe(0)
    act(() => {
      result.current.choose('Tomate chonto')
    })
    expect(result.current.step).toBe(1)
    act(() => {
      result.current.setQuantity('20')
      result.current.setPrice('2400')
    })
    expect(result.current.preview).toBe('20 lb × $2.400 = $48.000')
    act(() => {
      result.current.continue()
    })
    expect(result.current.step).toBe(2)
  })

  it('publishes through the harvests provider and reports success', () => {
    const { result } = renderHook(() => useNewHarvest(), { wrapper: Wrapper })
    act(() => {
      result.current.choose('Cebolla')
      result.current.setQuantity('60')
      result.current.setPrice('1500')
      result.current.continue()
      result.current.publish()
    })
    expect(result.current.published).toBe(true)
  })

  it('blocks continuing with an invalid quantity or price', () => {
    const { result } = renderHook(() => useNewHarvest(), { wrapper: Wrapper })
    act(() => {
      result.current.choose('Tomate chonto')
      result.current.setQuantity('0')
      result.current.setPrice('2400')
    })
    act(() => {
      result.current.continue()
    })
    expect(result.current.step).toBe(1)
    expect(result.current.errors.quantity).toBeTruthy()
  })

  it('goes back one step without losing the data', () => {
    const { result } = renderHook(() => useNewHarvest(), { wrapper: Wrapper })
    act(() => {
      result.current.choose('Cebolla')
      result.current.setQuantity('60')
      result.current.setPrice('1500')
      result.current.continue()
      result.current.back()
    })
    expect(result.current.step).toBe(1)
    expect(result.current.quantity).toBe('60')
  })
})
