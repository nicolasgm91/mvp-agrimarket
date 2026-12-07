import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AlertBanner } from '../components/AlertBanner'

describe('AlertBanner', () => {
  it('renders an info status message by default', () => {
    render(<AlertBanner message="Pedido confirmado" />)
    const banner = screen.getByRole('status')
    expect(banner).toHaveTextContent('Pedido confirmado')
    expect(banner).toHaveClass('alert-banner--info')
  })

  it('renders an error alert with the alert role', () => {
    render(<AlertBanner kind="error" message="No hay stock disponible" />)
    expect(screen.getByRole('alert')).toHaveClass('alert-banner--error')
  })

  it('hides the close button when no onClose is provided', () => {
    render(<AlertBanner message="Mensaje" />)
    expect(screen.queryByRole('button', { name: 'Cerrar aviso' })).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<AlertBanner kind="warning" message="2 cosechas vencen en 3 días" onClose={onClose} />)
    await user.click(screen.getByRole('button', { name: 'Cerrar aviso' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
