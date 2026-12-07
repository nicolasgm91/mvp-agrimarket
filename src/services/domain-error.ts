/**
 * Errores de dominio con mensaje orientado al usuario y un código, para que las
 * validaciones de UI distingan un conflicto accionable de datos de un fallo genérico.
 * Patrón replicado de la app en producción (AppError con statusCode).
 */
export type DomainErrorCode = 'BAD_REQUEST' | 'NOT_FOUND' | 'CONFLICT' | 'UNEXPECTED'

export class DomainError extends Error {
  readonly code: DomainErrorCode

  constructor(code: DomainErrorCode, message: string) {
    super(message)
    this.name = 'DomainError'
    this.code = code
  }

  static badRequest(message: string) {
    return new DomainError('BAD_REQUEST', message)
  }

  static notFound(message: string) {
    return new DomainError('NOT_FOUND', message)
  }

  static conflict(message: string) {
    return new DomainError('CONFLICT', message)
  }
}
