import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/tokens.css'
import App from './App.tsx'
import { AuthProvider } from './hooks/useAuth'
import { CatalogProvider } from './hooks/useCatalog'
import { HarvestsProvider } from './hooks/useHarvests'
import { OrdersProvider } from './hooks/useOrders'
import { CartProvider } from './hooks/useCart'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CatalogProvider>
          <HarvestsProvider>
            <OrdersProvider>
              <CartProvider>
                <App />
              </CartProvider>
            </OrdersProvider>
          </HarvestsProvider>
        </CatalogProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
