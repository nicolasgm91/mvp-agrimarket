import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Product, ProductCategory } from '../types/catalog.contract'
import { applyStockDeductions, getSeedProducts } from '../services/catalog.service'
import { productCatalogSchema } from '../types/catalog.contract'
import { readStored, writeStored } from '../services/storage.service'

const FALLBACK_ERROR = 'useCatalog debe usarse dentro de CatalogProvider'
const CATALOG_STORAGE_KEY = 'agrimarket.catalog'

interface CatalogContextValue {
  products: Product[]
  byId: (id: string) => Product | undefined
  byCategory: (category: ProductCategory | 'todas') => Product[]
  applyDeductions: (deductions: { productId: string; quantity: number }[]) => void
  addProduct: (product: Product) => void
  removeProduct: (id: string) => void
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(
    () => readStored(CATALOG_STORAGE_KEY, productCatalogSchema) ?? getSeedProducts(),
  )

  useEffect(() => {
    writeStored(CATALOG_STORAGE_KEY, products)
  }, [products])

  const byId = (id: string) => products.find((product) => product.id === id)

  const byCategory = (category: ProductCategory | 'todas') =>
    category === 'todas' ? products : products.filter((p) => p.category === category)

  const applyDeductions = (deductions: { productId: string; quantity: number }[]) => {
    setProducts(applyStockDeductions(products, deductions))
  }

  const addProduct = (product: Product) =>
    setProducts((current) => {
      const index = current.findIndex((p) => p.id === product.id)
      if (index === -1) return [...current, product]
      const next = [...current]
      next[index] = product
      return next
    })

  const removeProduct = (id: string) =>
    setProducts((current) => current.filter((p) => p.id !== id))

  return (
    <CatalogContext.Provider
      value={{ products, byId, byCategory, applyDeductions, addProduct, removeProduct }}
    >
      {children}
    </CatalogContext.Provider>
  )
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error(FALLBACK_ERROR)
  return ctx
}
