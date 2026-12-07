import type { NavItemProps } from '../types'
import './NavItem.css'

export function NavItem({ label, active = false, onClick }: NavItemProps) {
  const classes = active ? 'nav-item nav-item--active' : 'nav-item'
  return (
    <button
      type="button"
      className={classes}
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
    >
      {label}
    </button>
  )
}
