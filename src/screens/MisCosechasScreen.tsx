import { useState } from 'react'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { useHarvests } from '../hooks/useHarvests'
import { formatCOP } from '../services/format'
import type { HarvestStatus } from '../types/harvest.contract'
import './MisCosechasScreen.css'

const FILTERS: { label: string; value: HarvestStatus | 'todas' }[] = [
  { label: 'Todas', value: 'todas' },
  { label: 'Activas', value: 'activo' },
  { label: 'Pausadas', value: 'pausado' },
  { label: 'Agotadas', value: 'agotado' },
]

export function MisCosechasScreen() {
  const { harvests, setStatus, edit } = useHarvests()
  const [filter, setFilter] = useState<HarvestStatus | 'todas'>('todas')
  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState({ price: '', stock: '' })

  const visible = harvests
    .filter((harvest) => filter === 'todas' || harvest.status === filter)
    .filter((harvest) => harvest.name.toLowerCase().includes(query.trim().toLowerCase()))

  function startEditing(id: string, price: number, stock: number) {
    setEditingId(id)
    setDraft({ price: String(price), stock: String(stock) })
  }

  function saveEditing(id: string) {
    edit(id, { price: Number(draft.price), stock: Number(draft.stock) })
    setEditingId(null)
  }

  return (
    <div className="harvests">
      <header className="harvests__header">
        <div>
          <h1 className="harvests__title">Mis cosechas</h1>
          <p className="harvests__meta">{harvests.length} publicaciones</p>
        </div>
      </header>
      <div className="harvests__filters" role="group" aria-label="Filtros por estado">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? 'harvests__pill harvests__pill--active' : 'harvests__pill'}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
        <input
          className="harvests__search"
          type="search"
          placeholder="Buscar cosecha..."
          aria-label="Buscar cosechas"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <section className="harvests__list" aria-label="Tus cosechas">
        {visible.map((harvest) => (
          <article key={harvest.id} className="harvests__row">
            <span className="harvests__thumb" aria-hidden="true">{harvest.name.charAt(0)}</span>
            <div className="harvests__row-info">
              <p className="harvests__row-name">{harvest.name}</p>
              <p className="harvests__row-category">{harvest.category}</p>
            </div>
            {editingId === harvest.id ? (
              <div className="harvests__edit">
                <TextField label="Precio por libra" value={draft.price} onChange={(v) => setDraft({ ...draft, price: v })} type="number" prefix="$" />
                <TextField label="Stock (lb)" value={draft.stock} onChange={(v) => setDraft({ ...draft, stock: v })} type="number" suffix="lb" />
                <div className="harvests__edit-actions">
                  <Button variant="secondary" onClick={() => setEditingId(null)}>Cancelar</Button>
                  <Button onClick={() => saveEditing(harvest.id)}>Guardar</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="harvests__row-data">
                  <p className="harvests__row-stock">{harvest.stock} lb</p>
                  <p className="harvests__row-price">{formatCOP(harvest.price)}/lb</p>
                </div>
                <span className={`harvests__status harvests__status--${harvest.status}`}>
                  {harvest.status === 'activo' ? 'Activo' : harvest.status === 'pausado' ? 'Pausado' : 'Agotado'}
                </span>
                <div className="harvests__row-actions">
                  <Button variant="ghost" onClick={() => startEditing(harvest.id, harvest.price, harvest.stock)}>
                    Editar
                  </Button>
                  {harvest.status === 'pausado' ? (
                    <Button variant="secondary" onClick={() => setStatus(harvest.id, 'activo')}>
                      Reanudar
                    </Button>
                  ) : (
                    <Button variant="ghost" onClick={() => setStatus(harvest.id, 'pausado')}>
                      Pausar
                    </Button>
                  )}
                </div>
              </>
            )}
          </article>
        ))}
        {visible.length === 0 ? (
          <p className="harvests__empty">No tienes cosechas que coincidan con el filtro.</p>
        ) : null}
      </section>
    </div>
  )
}
