import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import type { User } from '../types/user.contract'
import { NAV_BY_ROLE } from '../types/navigation'
import { NavItem } from './NavItem'
import './AppShell.css'

export function AppShell({ user }: { user: User }) {
  const entries = NAV_BY_ROLE[user.role]
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <div className="app-shell__brand">
          <span className="app-shell__brand-mark">A</span>
          <span className="app-shell__brand-name">AgriMarket</span>
        </div>
        <nav className="app-shell__nav" aria-label="Principal">
          {entries.map((entry) => (
            <NavItem
              key={entry.path}
              label={entry.label}
              active={pathname.startsWith(entry.path)}
              onClick={() => navigate(entry.path)}
            />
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
