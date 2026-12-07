import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { useAuth } from '../hooks/useAuth'
import { useLoginForm } from '../hooks/useLoginForm'
import './LoginScreen.css'

const BULLETS = [
  'Publica tu cosecha en 3 pasos',
  'Precio justo, pago directo',
  'Comprobante digital de despacho',
]

export function LoginScreen() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const form = useLoginForm()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const result = form.submit()
    if (!result.ok || !result.user) return
    login(result.user)
    navigate(result.user.role === 'productor' ? '/panel' : '/catalogo')
  }

  return (
    <div className="auth-screen">
      <section className="auth-screen__brand auth-screen__brand--dark">
        <div className="auth-screen__logo">
          <span className="auth-screen__logo-mark auth-screen__logo-mark--light">A</span>
          <span className="auth-screen__logo-name">AgriMarket</span>
        </div>
        <div className="auth-screen__brand-spacer" />
        <h1 className="auth-screen__tagline">Del campo a tu mesa, sin intermediarios.</h1>
        <ul className="auth-screen__bullets">
          {BULLETS.map((bullet) => (
            <li key={bullet} className="auth-screen__bullet">
              <span className="auth-screen__dot" />
              {bullet}
            </li>
          ))}
        </ul>
      </section>
      <section className="auth-screen__form">
        <form className="auth-screen__card" onSubmit={handleSubmit} noValidate>
          <h2 className="auth-screen__title">Ingresa a tu cuenta</h2>
          <p className="auth-screen__subtitle">
            Gestiona tu cosecha y tus pedidos desde un solo lugar.
          </p>
          <TextField
            label="Correo electrónico"
            value={form.email}
            onChange={form.setEmail}
            type="email"
            placeholder="jose@finca.com"
            error={form.errors.email ?? null}
          />
          <TextField
            label="Contraseña"
            value={form.password}
            onChange={form.setPassword}
            type="password"
            error={form.errors.password ?? null}
          />
          <Button type="submit" fullWidth>
            Ingresar
          </Button>
          <div className="auth-screen__divider" role="presentation">
            <span>o</span>
          </div>
          <Link to="/registro" className="auth-screen__signup">
            <Button variant="secondary" fullWidth>
              Crear cuenta nueva
            </Button>
          </Link>
          <p className="auth-screen__terms">
            Al continuar aceptas los términos y la política de tratamiento de datos.
          </p>
        </form>
      </section>
    </div>
  )
}
