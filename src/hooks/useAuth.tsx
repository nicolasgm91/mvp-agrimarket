import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../types/user.contract'
import { readStored, removeStored, writeStored } from '../services/storage.service'
import { userSchema } from '../types/user.contract'

const AUTH_STORAGE_KEY = 'agrimarket.user'

interface AuthContextValue {
  user: User | null
  login: (user: User) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() =>
    readStored(AUTH_STORAGE_KEY, userSchema),
  )

  useEffect(() => {
    if (user) {
      writeStored(AUTH_STORAGE_KEY, user)
    } else {
      removeStored(AUTH_STORAGE_KEY)
    }
  }, [user])

  const login = (next: User) => setUser(next)
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
