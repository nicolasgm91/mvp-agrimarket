import { NavLink, Outlet } from 'react-router-dom'
import type { User } from '../types/user.contract'
import { NAV_BY_ROLE } from '../types/navigation'
import './AppShell.css'

export function AppShell({ user }: { user: User }) {
  const entries = NAV_BY_ROLE[user.role]
  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <div className="app-shell__brand">
          <span className="app-shell__brand-mark">A</span>
          <span className="app-shell__brand-name">AgriMarket</span>
        </div>
        <nav className="app-shell__nav" aria-label="Principal">
          {entries.map((entry) => (
            <NavLink
              key={entry.path}
              to={entry.path}
              className={({ isActive }) =>
                isActive ? 'nav-item nav-item--active' : 'nav-item'
              }
            >
              {entry.label}
            </NavLink>
          ))}
        </nav>
        <div className="app-shell__user">
          <p className="app-shell__user-name">{user.name}</p>
          <p className="app-shell__user-detail">
            {user.role === 'comprador' ? 'Rest. La Cosecha' : 'Finca El Porvenir'}
          </p>
        </div>
      </aside>
      <main className="app-shell__content">
        <Outlet />
      </main>
    </div>
  )
}
