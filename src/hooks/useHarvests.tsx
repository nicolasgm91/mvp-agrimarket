import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Harvest, HarvestStatus } from '../types/harvest.contract'
import { harvestListSchema } from '../types/harvest.contract'
import {
  createHarvest,
  setHarvestStatus,
  updateHarvest,
  type UpdateHarvestInput,
} from '../services/harvest.service'
import { harvestToProduct } from '../services/harvest-mapping'
import { readStored, writeStored } from '../services/storage.service'
import { useCatalog } from './useCatalog'

const FALLBACK_ERROR = 'useHarvests debe usarse dentro de HarvestsProvider'
const HARVESTS_STORAGE_KEY = 'agrimarket.harvests'

/** Cosechas sembradas del productor (datos quemados), según los datos del prototipo. */
const SEED_HARVESTS: Harvest[] = [
  { id: 'tomate-chonto', name: 'Tomate chonto', category: 'hortalizas', farm: 'Finca El Porvenir', price: 2400, stock: 250, status: 'activo' },
  { id: 'lechuga-crespa', name: 'Lechuga crespa', category: 'hortalizas', farm: 'Finca El Porvenir', price: 1100, stock: 80, status: 'activo' },
  { id: 'papa-criolla', name: 'Papa criolla', category: 'hortalizas', farm: 'Finca El Porvenir', price: 1900, stock: 0, status: 'agotado' },
  { id: 'frijol-cargamanto', name: 'Frijol cargamanto', category: 'granos', farm: 'Finca El Porvenir', price: 2800, stock: 150, status: 'activo' },
]

interface HarvestsContextValue {
  harvests: Harvest[]
  publish: (input: { name: string; quantity: number; price: number }) => void
  setStatus: (id: string, status: HarvestStatus) => void
  edit: (id: string, changes: UpdateHarvestInput) => void
}

const HarvestsContext = createContext<HarvestsContextValue | null>(null)

export function HarvestsProvider({ children }: { children: ReactNode }) {
  const [harvests, setHarvests] = useState<Harvest[]>(
    () => readStored(HARVESTS_STORAGE_KEY, harvestListSchema) ?? SEED_HARVESTS,
  )
  const harvestsRef = useRef(harvests)
  const catalog = useCatalog()

  useEffect(() => {
    writeStored(HARVESTS_STORAGE_KEY, harvests)
  }, [harvests])

  /** Aplica la operación pura contra la referencia espejo y sincroniza el catálogo
   * fuera de los updaters de estado, para que los efectos corran una sola vez. */
  const commit = (next: Harvest[]) => {
    harvestsRef.current = next
    setHarvests(next)
  }

  const publish = (input: { name: string; quantity: number; price: number }) => {
    const harvest = createHarvest(input)
    const index = harvestsRef.current.findIndex((h) => h.id === harvest.id)
    const next = [...harvestsRef.current]
    if (index === -1) next.push(harvest)
    else next[index] = harvest
    commit(next)
    catalog.addProduct(harvestToProduct(harvest))
  }

  const changeStatus = (id: string, status: HarvestStatus) => {
    const next = setHarvestStatus(harvestsRef.current, id, status)
    commit(next)
    if (status === 'pausado') {
      catalog.removeProduct(id)
    } else if (status === 'activo') {
      const restored = next.find((h) => h.id === id)
      if (restored) catalog.addProduct(harvestToProduct(restored))
    }
  }

  const edit = (id: string, changes: UpdateHarvestInput) => {
    const next = updateHarvest(harvestsRef.current, id, changes)
    commit(next)
    const edited = next.find((h) => h.id === id)
    if (edited && edited.status !== 'pausado') {
      catalog.addProduct(harvestToProduct(edited))
    }
  }

  return (
    <HarvestsContext.Provider value={{ harvests, publish, setStatus: changeStatus, edit }}>
      {children}
    </HarvestsContext.Provider>
  )
}

export function useHarvests(): HarvestsContextValue {
  const ctx = useContext(HarvestsContext)
  if (!ctx) throw new Error(FALLBACK_ERROR)
  return ctx
}
