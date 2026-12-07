import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { useAuth } from './hooks/useAuth'
import { LoginScreen } from './screens/LoginScreen'
import { RegistroScreen } from './screens/RegistroScreen'
import { CatalogoScreen } from './screens/CatalogoScreen'
import { DetalleScreen } from './screens/DetalleScreen'
import { CarritoScreen } from './screens/CarritoScreen'
import { ComprobanteScreen } from './screens/ComprobanteScreen'
import { PanelScreen } from './screens/PanelScreen'
import { NuevaCosechaScreen } from './screens/NuevaCosechaScreen'
import { MisCosechasScreen } from './screens/MisCosechasScreen'
import { MisPedidosScreen } from './screens/MisPedidosScreen'
import { ReportesScreen } from './screens/ReportesScreen'

function ProtectedLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <AppShell user={user} />
}

/** Sends "/" and unknown paths to the screen of the active role, or to the
 * login when there is no session. */
function RoleHome() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'productor' ? '/panel' : '/catalogo'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/registro" element={<RegistroScreen />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/catalogo" element={<CatalogoScreen />} />
        <Route path="/producto/:productId" element={<DetalleScreen />} />
        <Route path="/carrito" element={<CarritoScreen />} />
        <Route path="/comprobante/:orderId" element={<ComprobanteScreen />} />
        <Route path="/pedidos" element={<MisPedidosScreen />} />
        <Route path="/comprobantes" element={<MisPedidosScreen />} />
        <Route path="/reportes" element={<ReportesScreen />} />
        <Route path="/panel" element={<PanelScreen />} />
        <Route path="/cosechas" element={<MisCosechasScreen />} />
        <Route path="/nueva-cosecha" element={<NuevaCosechaScreen />} />
      </Route>
      <Route path="/" element={<RoleHome />} />
      <Route path="*" element={<RoleHome />} />
    </Routes>
  )
}
