import { renderHook, act } from '@testing-library/react'
import { useLoginForm, type LoginSubmitResult } from '../hooks/useLoginForm'

describe('useLoginForm', () => {
  it('rechaza un correo con formato invalido aunque no este vacio', () => {
    const { result } = renderHook(() => useLoginForm())
    let outcome: LoginSubmitResult | undefined
    act(() => {
      result.current.setEmail('prueba@restaurante')
      result.current.setPassword('secreto123')
    })
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome).toEqual({ ok: false })
    expect(result.current.errors.email).toBe('Ingresa un correo válido')
  })

  it('rejects an empty submit with both field errors', () => {
    const { result } = renderHook(() => useLoginForm())
    let outcome: LoginSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome).toEqual({ ok: false })
    expect(result.current.errors.email).toBe('El correo es obligatorio')
    expect(result.current.errors.password).toContain('8 caracteres')
  })

  it('accepts a valid submit as the buyer demo user', () => {
    const { result } = renderHook(() => useLoginForm())
    act(() => {
      result.current.setEmail('laura@rest.com')
      result.current.setPassword('secreto123')
    })
    let outcome: LoginSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome).toEqual({
      ok: true,
      user: { name: 'Laura Martínez', email: 'laura@rest.com', role: 'comprador' },
    })
  })

  it('maps jose@finca.com to the producer demo user', () => {
    const { result } = renderHook(() => useLoginForm())
    act(() => {
      result.current.setEmail('jose@finca.com')
      result.current.setPassword('secreto123')
    })
    let outcome: LoginSubmitResult | undefined
    act(() => {
      outcome = result.current.submit()
    })
    expect(outcome?.ok).toBe(true)
    expect(outcome?.user?.role).toBe('productor')
    expect(outcome?.user?.name).toBe('José Pilar')
  })

  it('clears field errors after a valid submit', () => {
    const { result } = renderHook(() => useLoginForm())
    act(() => {
      result.current.submit()
    })
    expect(result.current.errors.email).toBeDefined()
    act(() => {
      result.current.setEmail('laura@rest.com')
      result.current.setPassword('secreto123')
      result.current.submit()
    })
    expect(result.current.errors.email).toBeUndefined()
    expect(result.current.errors.password).toBeUndefined()
  })
})
