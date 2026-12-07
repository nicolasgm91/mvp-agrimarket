import { z } from 'zod'

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string().min(1),
  farm: z.string().min(1),
  unitPrice: z.number().positive(),
  quantity: z.number().int().min(1),
})

export type CartItem = z.infer<typeof cartItemSchema>

export const cartItemsSchema = z.array(cartItemSchema)

export interface CartBreakdown {
  totalWeight: number
  subtotal: number
  freight: number
  discount: number
  total: number
}
