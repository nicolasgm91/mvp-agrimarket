import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '../components/Button'

describe('Button', () => {
  it('renders its label with the primary variant by default', () => {
    render(<Button>Ingresar</Button>)
    const btn = screen.getByRole('button', { name: 'Ingresar' })
    expect(btn).toHaveClass('btn', 'btn--primary')
  })

  it('applies the requested variant class', () => {
    render(<Button variant="danger">Eliminar</Button>)
    expect(screen.getByRole('button')).toHaveClass('btn--danger')
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Guardar</Button>)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button onClick={onClick} disabled>
        Confirmar
      </Button>,
    )
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
    await user.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })
})
