import { z } from 'zod'

/** Única fuente de verdad de la forma del usuario de sesión (payload del almacenamiento). */
export const roleSchema = z.enum(['productor', 'comprador'])

export const userSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  role: roleSchema,
})

export const emailSchema = userSchema.shape.email

export type Role = z.infer<typeof roleSchema>
export type User = z.infer<typeof userSchema>
