import { useNavigate } from 'react-router-dom'
import { StatCard } from '../components/StatCard'
import { Button } from '../components/Button'
import { useAuth } from '../hooks/useAuth'
import { useHarvests } from '../hooks/useHarvests'
import { useOrders } from '../hooks/useOrders'
import { formatCOP } from '../services/format'
import './PanelScreen.css'

export function PanelScreen() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { harvests } = useHarvests()
  const { orders } = useOrders()
  const firstName = (user?.name ?? 'Productor').split(' ')[0]

  const revenue = orders.reduce((sum, order) => sum + order.breakdown.total, 0)
  const availablePounds = harvests
    .filter((harvest) => harvest.status !== 'pausado')
    .reduce((sum, harvest) => sum + harvest.stock, 0)
  const activeHarvests = harvests.filter((harvest) => harvest.status === 'activo')

  return (
    <div className="panel">
      <header className="panel__header">
        <div>
          <h1 className="panel__title">Hola, {firstName}</h1>
          <p className="panel__subtitle">
            {orders.length > 0
              ? `Tienes ${orders.length} ${orders.length === 1 ? 'pedido nuevo' : 'pedidos nuevos'} por confirmar`
              : 'Todavía no hay pedidos nuevos'}
          </p>
        </div>
        <Button onClick={() => navigate('/nueva-cosecha')}>Nueva cosecha</Button>
      </header>
      <section className="panel__stats" aria-label="Métricas del mes">
        <StatCard label="Ventas del mes" value={formatCOP(revenue)} />
        <StatCard label="Pedidos activos" value={String(orders.length)} />
        <StatCard label="Libras disponibles" value={availablePounds.toLocaleString('es-CO')} />
      </section>
      {activeHarvests.length > 0 ? (
        <div className="panel__alert" role="status">
          <p>
            <strong>{activeHarvests.length} cosechas activas.</strong> Mantén tus precios al día
            para no perder ventas.
          </p>
          <Button variant="secondary" onClick={() => navigate('/cosechas')}>
            Actualizar precios
          </Button>
        </div>
      ) : null}
      <section className="panel__table-section" aria-label="Tus cosechas activas">
        <h2 className="panel__table-title">Tus cosechas activas</h2>
        <table className="panel__table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Stock</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {harvests.map((harvest) => (
              <tr key={harvest.id}>
                <td>{harvest.name}</td>
                <td>{harvest.stock} lb</td>
                <td>{formatCOP(harvest.price)}</td>
                <td>
                  <span
                    className={
                      harvest.status === 'activo'
                        ? 'panel__pill panel__pill--ok'
                        : harvest.status === 'pausado'
                          ? 'panel__pill panel__pill--paused'
                          : 'panel__pill panel__pill--empty'
                    }
                  >
                    {harvest.status === 'activo' ? 'Activo' : harvest.status === 'pausado' ? 'Pausado' : 'Agotado'}
                  </span>
                </td>
                <td>
                  <button type="button" className="panel__link" onClick={() => navigate('/cosechas')}>
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
