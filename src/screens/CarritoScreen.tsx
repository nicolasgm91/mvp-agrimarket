import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { AlertBanner } from '../components/AlertBanner'
import { useCart } from '../hooks/useCart'
import { formatCOP } from '../services/format'
import './CarritoScreen.css'

export function CarritoScreen() {
  const navigate = useNavigate()
  const { items, count, breakdown, setQuantity, removeItem, checkout } = useCart()
  const [error, setError] = useState<string | null>(null)

  function handleCheckout() {
    try {
      const order = checkout()
      navigate(`/comprobante/${order.id}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No fue posible confirmar el pedido')
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart">
        <header className="cart__header">
          <h1 className="cart__title">Confirma tu pedido</h1>
        </header>
        <div className="cart__empty">
          <p>Tu carrito está vacío.</p>
          <Button onClick={() => navigate('/catalogo')}>Ir al catálogo</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <header className="cart__header">
        <h1 className="cart__title">Confirma tu pedido</h1>
      </header>
      <div className="cart__layout">
        <section className="cart__items" aria-label="Productos en el carrito">
          {items.map((item) => (
            <article key={item.productId} className="cart__item">
              <div className="cart__item-media" aria-hidden="true" />
              <div className="cart__item-info">
                <p className="cart__item-name">{item.name}</p>
                <p className="cart__item-farm">{item.farm}</p>
                <p className="cart__item-price">
                  {item.quantity} lb · {formatCOP(item.unitPrice)}/lb
                </p>
              </div>
              <div className="cart__item-side">
                <p className="cart__item-total">{formatCOP(item.quantity * item.unitPrice)}</p>
                <div className="cart__item-controls">
                  <button
                    type="button"
                    aria-label={`Reducir cantidad de ${item.name}`}
                    onClick={() => setQuantity(item.productId, item.quantity - 5)}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    aria-label={`Aumentar cantidad de ${item.name}`}
                    onClick={() => setQuantity(item.productId, item.quantity + 5)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="cart__item-remove"
                    aria-label={`Quitar ${item.name}`}
                    onClick={() => removeItem(item.productId)}
                  >
                    Quitar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <aside className="cart__summary" aria-label="Resumen del pedido">
          <h2 className="cart__summary-title">Resumen del pedido</h2>
          <dl className="cart__breakdown">
            <div>
              <dt>Peso total</dt>
              <dd>{breakdown.totalWeight} lb</dd>
            </div>
            <div>
              <dt>Subtotal productos</dt>
              <dd>{formatCOP(breakdown.subtotal)}</dd>
            </div>
            <div>
              <dt>Flete estimado</dt>
              <dd>{formatCOP(breakdown.freight)}</dd>
            </div>
            {breakdown.discount > 0 ? (
              <div>
                <dt>Descuento primer pedido</dt>
                <dd>− {formatCOP(breakdown.discount)}</dd>
              </div>
            ) : null}
            <div className="cart__total">
              <dt>Total a pagar</dt>
              <dd>{formatCOP(breakdown.total)}</dd>
            </div>
          </dl>
          <span className="cart__delivery">{count} lb reservadas para entrega programada</span>
          {error ? <AlertBanner kind="error" message={error} /> : null}
          <Button fullWidth onClick={handleCheckout}>
            Confirmar pedido
          </Button>
          <p className="cart__note">
            Al confirmar se reserva el stock y se genera el comprobante de despacho.
          </p>
        </aside>
      </div>
    </div>
  )
}
