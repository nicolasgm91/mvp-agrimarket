import { act, renderHook } from '@testing-library/react'
import { AuthProvider, useAuth } from '../hooks/useAuth'

function useAuthConsumer() {
  return useAuth()
}

describe('useAuth', () => {
  it('throws when used outside AuthProvider', () => {
    expect(() => renderHook(useAuthConsumer)).toThrow('useAuth debe usarse dentro de AuthProvider')
  })

  it('starts with no session and persists login in localStorage', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(useAuthConsumer, { wrapper })
    expect(result.current.user).toBeNull()

    act(() => {
      result.current.login({ name: 'José Pilar', email: 'jose@finca.com', role: 'productor' })
    })
    expect(result.current.user?.role).toBe('productor')

    const stored = JSON.parse(localStorage.getItem('agrimarket.user') ?? '{}')
    expect(stored.name).toBe('José Pilar')
    expect(stored.role).toBe('productor')
  })

  it('restores the session from localStorage on init', () => {
    localStorage.setItem(
      'agrimarket.user',
      JSON.stringify({ name: 'Laura Martínez', email: 'laura@rest.com', role: 'comprador' }),
    )
    const wrapper = ({ children }: { children: React.ReactNode }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(useAuthConsumer, { wrapper })
    expect(result.current.user?.name).toBe('Laura Martínez')
  })

  it('clears the session and storage on logout', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(useAuthConsumer, { wrapper })
    act(() => {
      result.current.login({ name: 'Laura', email: 'laura@rest.com', role: 'comprador' })
    })
    act(() => {
      result.current.logout()
    })
    expect(result.current.user).toBeNull()
    expect(localStorage.getItem('agrimarket.user')).toBeNull()
  })

  it('ignores corrupted or invalid stored sessions', () => {
    localStorage.setItem('agrimarket.user', '{invalid json')
    const wrapper = ({ children }: { children: React.ReactNode }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(useAuthConsumer, { wrapper })
    expect(result.current.user).toBeNull()

    localStorage.setItem('agrimarket.user', JSON.stringify({ name: 'X', role: 'hacker' }))
    const second = renderHook(useAuthConsumer, { wrapper })
    expect(second.result.current.user).toBeNull()
  })
})
