import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TextField } from '../components/TextField'

function ControlledExample({ error }: { error?: string | null }) {
  const [value, setValue] = useState('')
  return (
    <TextField
      label="Precio por libra"
      value={value}
      onChange={setValue}
      error={error}
    />
  )
}

describe('TextField', () => {
  it('renders a visible label associated with the input', () => {
    render(<ControlledExample />)
    const input = screen.getByLabelText('Precio por libra')
    expect(input).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('updates its value as the user types (controlled)', async () => {
    const user = userEvent.setup()
    render(<ControlledExample />)
    await user.type(screen.getByLabelText('Precio por libra'), '2400')
    expect(screen.getByLabelText('Precio por libra')).toHaveValue('2400')
  })

  it('shows the error message and flags the input as invalid', () => {
    render(<ControlledExample error="El precio es obligatorio" />)
    const input = screen.getByLabelText('Precio por libra')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('El precio es obligatorio')
  })

  it('has no error state when no error is passed', () => {
    render(<ControlledExample />)
    const input = screen.getByLabelText('Precio por libra')
    expect(input).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
