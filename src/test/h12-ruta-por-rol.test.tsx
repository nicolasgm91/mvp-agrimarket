import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactNode } from 'react'
import App from '../App'
import { AuthProvider } from '../hooks/useAuth'
import { CatalogProvider } from '../hooks/useCatalog'
import { HarvestsProvider } from '../hooks/useHarvests'
import { OrdersProvider } from '../hooks/useOrders'
import { CartProvider } from '../hooks/useCart'

function FullApp({ initialEntry, session }: { initialEntry: string; session?: string }) {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[initialEntry]}>
      <AuthProvider>
        <CatalogProvider>
          <HarvestsProvider>
            <OrdersProvider>
              <CartProvider>{children}</CartProvider>
            </OrdersProvider>
          </HarvestsProvider>
        </CatalogProvider>
      </AuthProvider>
    </MemoryRouter>
  )
  if (session) {
    localStorage.setItem('agrimarket.user', session)
  }
  return render(<App />, { wrapper })
}

const LAURA = JSON.stringify({ name: 'Laura Martínez', email: 'laura@rest.com', role: 'comprador' })
const JOSE = JSON.stringify({ name: 'José Pilar', email: 'jose@finca.com', role: 'productor' })

describe('H12: la raíz y las rutas desconocidas respetan la sesión', () => {
  it('con sesión de comprador, la raíz lleva al catálogo', () => {
    FullApp({ initialEntry: '/', session: LAURA })
    expect(screen.getByText('Catálogo de cosecha')).toBeInTheDocument()
  })

  it('con sesión de productor, la raíz lleva al panel', () => {
    FullApp({ initialEntry: '/', session: JOSE })
    expect(screen.getByText('Tus cosechas activas')).toBeInTheDocument()
  })

  it('sin sesión, la raíz lleva al login', () => {
    FullApp({ initialEntry: '/' })
    expect(screen.getByText('Ingresa a tu cuenta')).toBeInTheDocument()
  })
})
