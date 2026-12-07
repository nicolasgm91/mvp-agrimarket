import type { Role } from './user.contract'

export type { Role }

export interface NavEntry {
  path: string
  label: string
}

export const NAV_BY_ROLE: Record<Role, NavEntry[]> = {
  comprador: [
    { path: '/catalogo', label: 'Catálogo' },
    { path: '/pedidos', label: 'Mis pedidos' },
    { path: '/comprobantes', label: 'Comprobantes' },
    { path: '/reportes', label: 'Reportes' },
  ],
  productor: [
    { path: '/panel', label: 'Panel' },
    { path: '/cosechas', label: 'Mis cosechas' },
    { path: '/nueva-cosecha', label: 'Nueva cosecha' },
    { path: '/reportes', label: 'Reportes' },
  ],
}
