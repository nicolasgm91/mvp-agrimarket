/**
 * Único punto de acceso a localStorage. Toda lectura persistida pasa por un
 * contrato zod: los datos corruptos o alterados degradan a null, nunca rompen la aplicación.
 */
import type { ZodType } from 'zod'

export function readStored<T>(key: string, schema: ZodType<T>): T | null {
  const raw = localStorage.getItem(key)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw)
    const result = schema.safeParse(parsed)
    return result.success ? result.data : null
  } catch {
    return null
  }
}

export function writeStored<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function removeStored(key: string): void {
  localStorage.removeItem(key)
}
