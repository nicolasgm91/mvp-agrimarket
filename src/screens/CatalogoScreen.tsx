import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { Button } from '../components/Button'
import { useCatalog } from '../hooks/useCatalog'
import { useCart } from '../hooks/useCart'
import type { ProductCategory } from '../types/catalog.contract'
import './CatalogoScreen.css'

const FILTERS: { label: string; value: ProductCategory | 'todas' }[] = [
  { label: 'Todas', value: 'todas' },
  { label: 'Hortalizas', value: 'hortalizas' },
  { label: 'Frutas', value: 'frutas' },
  { label: 'Granos', value: 'granos' },
]

export function CatalogoScreen() {
  const navigate = useNavigate()
  const { byCategory } = useCatalog()
  const { count } = useCart()
  const [filter, setFilter] = useState<ProductCategory | 'todas'>('todas')
  const [query, setQuery] = useState('')

  const products = byCategory(filter).filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const available = products.filter((product) => product.stock > 0).length

  function openDetail(productId: string) {
    navigate(`/producto/${productId}`)
  }

  return (
    <div className="catalog">
      <header className="catalog__header">
        <div>
          <h1 className="catalog__title">Catálogo de cosecha</h1>
          <p className="catalog__meta">
            Actualizado hace 5 minutos · {available} productos disponibles
          </p>
        </div>
        <div className="catalog__actions">
          <input
            className="catalog__search"
            type="search"
            placeholder="Buscar tomate, lechuga..."
            aria-label="Buscar productos"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Button variant="accent" onClick={() => navigate('/carrito')}>
            Carrito · {count}
          </Button>
        </div>
      </header>
      <div className="catalog__filters" role="group" aria-label="Filtros de categoría">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={filter === item.value ? 'catalog__pill catalog__pill--active' : 'catalog__pill'}
            aria-pressed={filter === item.value}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <section className="catalog__grid" aria-label="Productos disponibles">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            className="catalog__card"
            aria-label={`Ver detalle de ${product.name}`}
            onClick={() => openDetail(product.id)}
          >
            <ProductCard
              name={product.name}
              farm={product.farm}
              price={product.price}
              unitLabel="/ lb"
              stock={product.stock}
              badge={product.badge ?? null}
            />
          </button>
        ))}
        {products.length === 0 ? (
          <p className="catalog__empty">No hay productos que coincidan con la búsqueda.</p>
        ) : null}
      </section>
    </div>
  )
}
