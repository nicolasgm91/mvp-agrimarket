import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { TextField } from '../components/TextField'
import { useAuth } from '../hooks/useAuth'
import { useRegistroForm } from '../hooks/useRegistroForm'
import './LoginScreen.css'
import './RegistroScreen.css'

const ROLE_OPTIONS = [
  { role: 'productor', title: 'Soy productor', detail: 'Vendo mi cosecha' },
  { role: 'comprador', title: 'Soy comprador', detail: 'Compro para mi negocio' },
] as const

export function RegistroScreen() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const form = useRegistroForm()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const result = form.submit()
    if (!result.ok || !result.user || !result.homePath) return
    login(result.user)
    navigate(result.homePath)
  }

  return (
    <div className="auth-screen">
      <section className="auth-screen__brand auth-screen__brand--light">
        <div className="auth-screen__logo">
          <span className="auth-screen__logo-mark auth-screen__logo-mark--dark">A</span>
          <span className="auth-screen__logo-name auth-screen__logo-name--dark">AgriMarket</span>
        </div>
        <div className="auth-screen__brand-spacer" />
        <h1 className="auth-screen__tagline auth-screen__tagline--dark">
          Únete a la red que conecta cosechas con restaurantes.
        </h1>
        <p className="auth-screen__brand-detail">
          Más de 1.200 productores y 340 establecimientos ya compran directo, sin
          intermediarios.
        </p>
      </section>
      <section className="auth-screen__form">
        <form className="registro__card" onSubmit={handleSubmit} noValidate>
          <h2 className="auth-screen__title">Crea tu cuenta</h2>
          <p className="auth-screen__subtitle">
            Elige cómo vas a usar AgriMarket. Puedes cambiarlo después.
          </p>
          <div className="registro__roles" role="radiogroup" aria-label="Rol de usuario">
            {ROLE_OPTIONS.map((option) => (
              <button
                key={option.role}
                type="button"
                className={
                  form.role === option.role
                    ? 'registro__role registro__role--selected'
                    : 'registro__role'
                }
                aria-pressed={form.role === option.role}
                onClick={() => form.setRole(option.role)}
              >
                <strong>{option.title}</strong>
                <span>{option.detail}</span>
              </button>
            ))}
          </div>
          <div className="registro__row">
            <TextField
              label="Nombre completo"
              value={form.name}
              onChange={form.setName}
              placeholder="José Pilar"
              error={form.errors.name ?? null}
            />
            <TextField
              label="Teléfono"
              value={form.phone}
              onChange={form.setPhone}
              placeholder="300 000 0000"
            />
          </div>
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
            placeholder="Mínimo 8 caracteres"
            error={form.errors.password ?? null}
          />
          <Button type="submit" fullWidth>
            Crear cuenta
          </Button>
          <p className="registro__login">
            ¿Ya tienes cuenta? <Link to="/login">Ingresa</Link>
          </p>
        </form>
      </section>
    </div>
  )
}
