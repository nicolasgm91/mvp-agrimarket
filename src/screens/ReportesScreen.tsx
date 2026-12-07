import { StatCard } from '../components/StatCard'
import { AlertBanner } from '../components/AlertBanner'
import { useOrders } from '../hooks/useOrders'
import { formatCOP } from '../services/format'
import './ReportesScreen.css'

/** Agrega los pedidos emitidos en los indicadores del reporte. */
export function ReportesScreen() {
  const { orders } = useOrders()

  const revenue = orders.reduce((sum, order) => sum + order.breakdown.total, 0)
  const averageTicket = orders.length > 0 ? Math.round(revenue / orders.length) : 0

  const byProduct = new Map<string, { pounds: number; revenue: number }>()
  for (const order of orders) {
    for (const item of order.items) {
      const current = byProduct.get(item.name) ?? { pounds: 0, revenue: 0 }
      byProduct.set(item.name, {
        pounds: current.pounds + item.quantity,
        revenue: current.revenue + item.quantity * item.unitPrice,
      })
    }
  }
  const ranked = [...byProduct.entries()].sort((a, b) => b[1].revenue - a[1].revenue)
  const maxRevenue = ranked[0]?.[1].revenue ?? 0

  return (
    <div className="reports">
      <header className="reports__header">
        <div>
          <h1 className="reports__title">Reportes</h1>
          <p className="reports__meta">Últimos 30 días</p>
        </div>
      </header>
      <section className="reports__kpis" aria-label="Indicadores del período">
        <StatCard label="Ingresos" value={formatCOP(revenue)} />
        <StatCard label="Pedidos" value={String(orders.length)} />
        <StatCard label="Ticket promedio" value={formatCOP(averageTicket)} />
        <StatCard label="Producto más vendido" value={ranked[0]?.[0] ?? 'Sin ventas aún'} />
      </section>
      {orders.length === 0 ? (
        <AlertBanner
          kind="info"
          message="Los reportes se calculan sobre pedidos entregados. Todavía no hay pedidos en esta sesión."
        />
      ) : (
        <section className="reports__chart" aria-label="Ventas por producto">
          <h2 className="reports__subtitle">Ventas por producto</h2>
          <div className="reports__bars">
            {ranked.map(([name, data]) => (
              <div key={name} className="reports__bar-row">
                <span className="reports__bar-label">{name}</span>
                <div className="reports__bar-track">
                  <div
                    className="reports__bar-fill"
                    style={{ width: `${maxRevenue > 0 ? (data.revenue / maxRevenue) * 100 : 0}%` }}
                  />
                </div>
                <span className="reports__bar-value">{formatCOP(data.revenue)}</span>
              </div>
            ))}
          </div>
          <table className="reports__table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Libras</th>
                <th>Ingresos</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map(([name, data]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{data.pounds} lb</td>
                  <td>{formatCOP(data.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="reports__note">
            Datos calculados sobre pedidos confirmados en esta sesión. Actualización inmediata.
          </p>
        </section>
      )}
    </div>
  )
}
