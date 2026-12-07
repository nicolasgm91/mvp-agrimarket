import { z } from 'zod'
import { productCategorySchema } from './catalog.contract'

export const harvestStatusSchema = z.enum(['activo', 'pausado', 'agotado'])

export const harvestSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: productCategorySchema,
  farm: z.string().min(1),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  status: harvestStatusSchema,
})

export type HarvestStatus = z.infer<typeof harvestStatusSchema>
export type Harvest = z.infer<typeof harvestSchema>

export const harvestListSchema = z.array(harvestSchema)
