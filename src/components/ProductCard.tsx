import type { ProductCardProps } from '../types'
import { formatCOP } from '../services/format'
import './ProductCard.css'

export function ProductCard({
  name,
  farm,
  price,
  unitLabel = '',
  badge = null,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__media" role="img" aria-label={`Foto de ${name}`} />
      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__farm">{farm}</p>
        <p className="product-card__price">
          {formatCOP(price)} {unitLabel}
        </p>
        {badge ? <span className="product-card__badge">{badge}</span> : null}
      </div>
    </article>
  )
}
