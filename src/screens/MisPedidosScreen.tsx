import { Link } from 'react-router-dom'
import { useOrders } from '../hooks/useOrders'
import { formatCOP } from '../services/format'
import './MisPedidosScreen.css'

/** Lista los pedidos emitidos en esta sesión, para ambos roles. */
export function MisPedidosScreen() {
  const { orders } = useOrders()

  return (
    <div className="orders">
      <header className="orders__header">
        <h1 className="orders__title">Mis pedidos</h1>
        <p className="orders__meta">
          {orders.length === 1 ? '1 pedido' : `${orders.length} pedidos`} en esta sesión
        </p>
      </header>
      {orders.length === 0 ? (
        <p className="orders__empty">
          Todavía no hay pedidos. Cuando confirmes una compra aparecerá aquí con su comprobante.
        </p>
      ) : (
        <section className="orders__list" aria-label="Pedidos emitidos">
          {orders.map((order) => (
            <article key={order.id} className="orders__row">
              <div className="orders__row-info">
                <p className="orders__row-id">{order.id}</p>
                <p className="orders__row-detail">
                  {order.producer} · {order.breakdown.totalWeight} lb · {order.deliveryWindow}
                </p>
              </div>
              <p className="orders__row-total">{formatCOP(order.breakdown.total)}</p>
              <Link to={`/comprobante/${order.id}`} className="orders__link">
                Ver comprobante
              </Link>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}
