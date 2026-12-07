import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { useOrders } from '../hooks/useOrders'
import { formatCOP } from '../services/format'
import './ComprobanteScreen.css'

export function ComprobanteScreen() {
  const { orderId = '' } = useParams()
  const { orders } = useOrders()
  const order = orders.find((candidate) => candidate.id === orderId)

  if (!order) {
    return (
      <div className="receipt receipt--missing">
        <p>El comprobante {orderId} no existe en esta sesión.</p>
        <Link to="/catalogo">Volver al catálogo</Link>
      </div>
    )
  }

  return (
    <div className="receipt">
      <article className="receipt__card">
        <div className="receipt__check" aria-hidden="true">
          ✓
        </div>
        <h1 className="receipt__title">Pedido confirmado</h1>
        <p className="receipt__subtitle">
          Tu solicitud quedó reservada. Le enviamos el aviso al productor.
        </p>
        <p className="receipt__number">{order.id}</p>
        <dl className="receipt__breakdown">
          <div>
            <dt>Productor</dt>
            <dd>{order.producer}</dd>
          </div>
          <div>
            <dt>Fecha de entrega</dt>
            <dd>{order.deliveryWindow}</dd>
          </div>
          <div>
            <dt>Peso total</dt>
            <dd>{order.breakdown.totalWeight} lb</dd>
          </div>
          <div>
            <dt>Subtotal productos</dt>
            <dd>{formatCOP(order.breakdown.subtotal)}</dd>
          </div>
          <div>
            <dt>Flete</dt>
            <dd>{formatCOP(order.breakdown.freight)}</dd>
          </div>
          {order.breakdown.discount > 0 ? (
            <div>
              <dt>Descuento primer pedido</dt>
              <dd>− {formatCOP(order.breakdown.discount)}</dd>
            </div>
          ) : null}
          <div className="receipt__total">
            <dt>Total</dt>
            <dd>{formatCOP(order.breakdown.total)}</dd>
          </div>
        </dl>
        <div className="receipt__actions">
          <Button onClick={() => window.print()}>Descargar comprobante</Button>
          <Link to="/catalogo">
            <Button variant="ghost" fullWidth>
              Volver al catálogo
            </Button>
          </Link>
        </div>
      </article>
    </div>
  )
}
