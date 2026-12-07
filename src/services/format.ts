/** Formatea un valor como pesos colombianos: 2400 -> «$2.400». */
export function formatCOP(value: number): string {
  return `$${value.toLocaleString('es-CO')}`
}
