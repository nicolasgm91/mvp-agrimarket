import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NavItem } from '../components/NavItem'

describe('NavItem', () => {
  it('renders inactive by default', () => {
    render(<NavItem label="Catalogo" />)
    const item = screen.getByRole('button', { name: 'Catalogo' })
    expect(item).toHaveClass('nav-item')
    expect(item).not.toHaveClass('nav-item--active')
    expect(item).not.toHaveAttribute('aria-current')
  })

  it('marks itself as the current page when active', () => {
    render(<NavItem label="Catalogo" active />)
    const item = screen.getByRole('button', { name: 'Catalogo' })
    expect(item).toHaveClass('nav-item--active')
    expect(item).toHaveAttribute('aria-current', 'page')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<NavItem label="Reportes" onClick={onClick} />)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
