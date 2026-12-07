import type { Product } from '../types/catalog.contract'
import type { Harvest } from '../types/harvest.contract'

/** Mapea una cosecha del productor a la forma de producto del catálogo. */
export function harvestToProduct(harvest: Harvest): Product {
  return {
    id: harvest.id,
    name: harvest.name,
    category: harvest.category,
    farm: harvest.farm,
    price: harvest.price,
    stock: harvest.stock,
    badge: 'Cosechado hoy',
  }
}
