import { render, screen } from '@testing-library/react'
import { ProductCard } from '../components/ProductCard'

describe('ProductCard', () => {
  it('renders the product name, farm, formatted price and badge', () => {
    render(
      <ProductCard
        name="Tomate chonto"
        farm="Finca El Porvenir"
        price={2400}
        unitLabel="/ lb"
        badge="Cosechado hoy"
      />,
    )
    expect(screen.getByText('Tomate chonto')).toBeInTheDocument()
    expect(screen.getByText('Finca El Porvenir')).toBeInTheDocument()
    expect(screen.getByText('$2.400 / lb')).toBeInTheDocument()
    expect(screen.getByText('Cosechado hoy')).toBeInTheDocument()
  })

  it('renders without a badge and without a unit label when omitted', () => {
    render(<ProductCard name="Papa criolla" farm="Finca La Esperanza" price={1900} />)
    expect(screen.getByText('Papa criolla')).toBeInTheDocument()
    expect(screen.getByText('$1.900')).toBeInTheDocument()
    expect(screen.queryByText('Cosechado hoy')).not.toBeInTheDocument()
  })

  it('muestra la disponibilidad en libras cuando llega el stock (H7)', () => {
    render(
      <ProductCard
        name="Tomate chonto"
        farm="Finca El Porvenir"
        price={2400}
        unitLabel="/ lb"
        stock={250}
      />,
    )
    expect(screen.getByText('250 lb disponibles')).toBeInTheDocument()
  })

  it('no muestra disponibilidad cuando no llega stock', () => {
    render(<ProductCard name="Papa criolla" farm="Finca La Esperanza" price={1900} />)
    expect(screen.queryByText(/lb disponibles/)).not.toBeInTheDocument()
  })
})
