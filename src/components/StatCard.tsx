import type { StatCardProps } from '../types'
import './StatCard.css'

export function StatCard({ label, value, trend = null }: StatCardProps) {
  return (
    <article className="stat-card">
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value}</p>
      {trend ? <span className="stat-card__trend">{trend}</span> : null}
    </article>
  )
}
