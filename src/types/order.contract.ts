import { z } from 'zod'
import { cartItemSchema } from './cart.contract'

export const cartBreakdownSchema = z.object({
  totalWeight: z.number().int().min(0),
  subtotal: z.number().min(0),
  freight: z.number().min(0),
  discount: z.number().min(0),
  total: z.number().min(0),
})

export const orderSchema = z.object({
  id: z.string().regex(/^AGM-2026-\d{6}$/),
  items: z.array(cartItemSchema).min(1),
  breakdown: cartBreakdownSchema,
  producer: z.string().min(1),
  deliveryWindow: z.string().min(1),
})

export type Order = z.infer<typeof orderSchema>

export const orderListSchema = z.array(orderSchema)
