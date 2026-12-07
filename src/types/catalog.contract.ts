import { z } from 'zod'

export const productCategorySchema = z.enum(['hortalizas', 'frutas', 'granos'])

export const productSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: productCategorySchema,
  farm: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  badge: z.string().nullable().optional(),
})

export type ProductCategory = z.infer<typeof productCategorySchema>
export type Product = z.infer<typeof productSchema>

export const productCatalogSchema = z.array(productSchema)
