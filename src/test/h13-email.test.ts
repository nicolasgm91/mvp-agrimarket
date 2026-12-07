import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { emailSchema, userSchema } from '../types/user.contract'

describe('H13: el correo del contrato valida el formato', () => {
  it('acepta correos con dominio y TLD', () => {
    expect(emailSchema.safeParse('laura@rest.com').success).toBe(true)
  })

  it('rechaza correos sin TLD, que moririan al recargar la sesion', () => {
    expect(emailSchema.safeParse('prueba@restaurante').success).toBe(false)
    expect(emailSchema.safeParse('sin-arroba').success).toBe(false)
  })

  it('el contrato de usuario rechaza sesiones con correo malformado', () => {
    expect(
      userSchema.safeParse({ name: 'X', email: 'prueba@restaurante', role: 'comprador' }).success,
    ).toBe(false)
  })
})
