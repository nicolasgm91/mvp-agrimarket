import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { AlertBanner } from '../components/AlertBanner'
import { useCatalog } from '../hooks/useCatalog'
import { useCart } from '../hooks/useCart'
import { formatCOP } from '../services/format'
import './DetalleScreen.css'

export function DetalleScreen() {
  const { productId = '' } = useParams()
  const navigate = useNavigate()
  const { byId } = useCatalog()
  const { add } = useCart()
  const product = byId(productId)
  const [quantity, setQuantity] = useState('20')
  const [error, setError] = useState<string | null>(null)

  if (!product) {
    return (
      <div className="detail">
        <AlertBanner kind="warning" message="El producto no está disponible en el catálogo." />
        <Link to="/catalogo" className="detail__back">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const parsed = Number.parseInt(quantity, 10)
  const validQuantity = Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  const estimatedTotal = validQuantity * product.price

  function handleAdd() {
    try {
      add(product!, validQuantity)
      navigate('/carrito')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'No fue posible agregar el producto')
    }
  }

  return (
    <div className="detail">
      <header className="detail__header">
        <Link to="/catalogo" className="detail__back">
          ← Volver al catálogo
        </Link>
        <span className="detail__breadcrumb">
          Catalogo / {product.category} / {product.name}
        </span>
      </header>
      <div className="detail__layout">
        <div className="detail__media" role="img" aria-label={`Foto de ${product.name}`}>
          Foto de la cosecha
        </div>
        <section className="detail__info">
          <h1 className="detail__title">{product.name}</h1>
          <p className="detail__farm">{product.farm}, Cundinamarca</p>
          <div className="detail__price-row">
            <p className="detail__price">{formatCOP(product.price)}</p>
            <p className="detail__unit">/ libra</p>
          </div>
          <div className="detail__badges">
            <span className="detail__badge detail__badge--stock">
              {product.stock > 0 ? `${product.stock} lb disponibles` : 'Agotado'}
            </span>
            {product.badge ? (
              <span className="detail__badge detail__badge--fresh">{product.badge}</span>
            ) : null}
          </div>
          <p className="detail__description">
            Producto seleccionado y empacado en canastilla de 20 lb. Entrega programada por
            AgriMarket con comprobante digital.
          </p>
          <div className="detail__quantity">
            <TextField
              label="Cantidad (lb)"
              value={quantity}
              onChange={setQuantity}
              type="number"
            />
          </div>
          <div className="detail__total-row">
            <p className="detail__total-label">Total estimado:</p>
            <p className="detail__total">{formatCOP(estimatedTotal)}</p>
          </div>
          {error ? <AlertBanner kind="error" message={error} /> : null}
          <div className="detail__actions">
            <Button onClick={handleAdd} disabled={validQuantity <= 0 || product.stock === 0}>
              Agregar al carrito
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
