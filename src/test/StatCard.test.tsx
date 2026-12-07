import { render, screen } from '@testing-library/react'
import { StatCard } from '../components/StatCard'

describe('StatCard', () => {
  it('renders the label, value and trend', () => {
    render(<StatCard label="Ventas del mes" value="$3.480.000" trend="+12%" />)
    expect(screen.getByText('Ventas del mes')).toBeInTheDocument()
    expect(screen.getByText('$3.480.000')).toBeInTheDocument()
    expect(screen.getByText('+12%')).toBeInTheDocument()
  })

  it('renders without trend when omitted', () => {
    render(<StatCard label="Pedidos activos" value="8" />)
    expect(screen.getByText('Pedidos activos')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.queryByText('+12%')).not.toBeInTheDocument()
  })
})
