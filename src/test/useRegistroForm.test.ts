import { renderHook, act } from '@testing-library/react'
import { useRegistroForm, type RegistroSubmitResult } from '../hooks/useRegistroForm'

describe('useRegistroForm', () => {
  it('rechaza un correo con formato invalido en el registro', () => {
    const { result } = renderHook(() => useRegistroForm())
    let outcome: RegistroSubmitResult | undefined
    act(() => {
      result.current.setName('Camilo Rojas')
      result.current.setEmail('camilo@correo')
      result.current.setPassword('prueba12345')
    })
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome?.ok).toBe(false)
    expect(result.current.errors.email).toBe('Ingresa un correo válido')
  })
  it('defaults to the producer role and rejects an empty submit', () => {
    const { result } = renderHook(() => useRegistroForm())
    expect(result.current.role).toBe('productor')
    let outcome: RegistroSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome?.ok).toBe(false)
    expect(result.current.errors.name).toBe('El nombre es obligatorio')
    expect(result.current.errors.email).toBe('El correo es obligatorio')
    expect(result.current.errors.password).toBe('Mínimo 8 caracteres')
  })

  it('creates a producer account and routes to the panel', () => {
    const { result } = renderHook(() => useRegistroForm())
    act(() => {
      result.current.setName('José Pilar')
      result.current.setEmail('jose@finca.com')
      result.current.setPassword('cosecha2026')
    })
    let outcome: RegistroSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome).toEqual({
      ok: true,
      user: { name: 'José Pilar', email: 'jose@finca.com', role: 'productor' },
      homePath: '/panel',
    })
  })

  it('creates a buyer account and routes to the catalog', () => {
    const { result } = renderHook(() => useRegistroForm())
    act(() => {
      result.current.setRole('comprador')
      result.current.setName('Laura Martínez')
      result.current.setEmail('laura@rest.com')
      result.current.setPassword('restaurante1')
    })
    let outcome: RegistroSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome?.ok).toBe(true)
    expect(outcome?.homePath).toBe('/catalogo')
    expect(outcome?.user?.role).toBe('comprador')
  })

  it('keeps the typed name trimmed', () => {
    const { result } = renderHook(() => useRegistroForm())
    act(() => {
      result.current.setName('  José Pilar  ')
      result.current.setEmail('jose@finca.com')
      result.current.setPassword('cosecha2026')
    })
    let outcome: RegistroSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome?.user?.name).toBe('José Pilar')
  })
})
